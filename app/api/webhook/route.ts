import { createUser } from "@/lib/actions/user.action";
import { verifyWebhook } from "@clerk/nextjs/webhooks";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  let evt;
  try {
    evt = await verifyWebhook(req);
  } catch (err) {
    console.log(err);
    return new Response("Error verifying webhook", { status: 400 });
  }

  try {
    const eventType = evt.type;

    if (eventType === "user.created") {
      const { id, username, email_addresses, image_url } = evt.data;

      const payload = {
        clerkId: id,
        email: email_addresses?.[0]?.email_address,
        name: username!,
        username: username!,
        avatar: image_url,
      };

      const user = await createUser(payload);

      if (!user?.success) {
        return NextResponse.json(
          { message: "Failed to create user", error: user?.error },
          { status: 500 }
        );
      }

      return NextResponse.json({ message: "User created successfully", user });
    }

    return new Response("Webhook received", { status: 200 });
  } catch (err) {
    return NextResponse.json(
      {
        message: "Webhook handler error",
        error: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
