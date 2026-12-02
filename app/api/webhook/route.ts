import createUser from "@/lib/actions/user.action";
import { verifyWebhook } from "@clerk/nextjs/webhooks";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  console.log("[Webhook] Incoming POST /api/webhook");

  let evt;
  try {
    evt = await verifyWebhook(req);
    console.log("[Webhook] Verified event:", evt.type);
    console.log("[Webhook] Event data:", JSON.stringify(evt.data, null, 2));
  } catch (err) {
    console.error("[Webhook] Error verifying webhook:", err);
    return new Response("Error verifying webhook", { status: 400 });
  }

  try {
    const eventType = evt.type;

    if (eventType === "user.created") {
      const { id, username, email_addresses, image_url, first_name, last_name } =
        evt.data;

      const primaryEmail =
        email_addresses?.[0]?.email_address || `${id}@clerk.example`;
      const fallbackName =
        [first_name, last_name].filter(Boolean).join(" ") ||
        primaryEmail.split("@")[0] ||
        id;

      const payload = {
        clerkId: id,
        email: primaryEmail,
        name: username || fallbackName,
        username: username || `${primaryEmail.split("@")[0]}_${id.slice(-6)}`,
        avatar: image_url,
      };
      console.log("[Webhook] Creating user with payload:", payload);

      const user = await createUser(payload);
      console.log("[Webhook] createUser result:", user);

      if (!user?.success) {
        console.error("[Webhook] Failed to create user:", user?.error);
        return NextResponse.json(
          { message: "Failed to create user", error: user?.error },
          { status: 500 }
        );
      }

      return NextResponse.json({ message: "User created successfully", user });
    }

    return new Response("Webhook received", { status: 200 });
  } catch (err) {
    console.error("[Webhook] Unexpected handler error:", err);
    return NextResponse.json(
      {
        message: "Webhook handler error",
        error: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
