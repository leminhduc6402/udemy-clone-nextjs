import createUser from "@/lib/actions/user.action";
import { verifyWebhook } from "@clerk/nextjs/webhooks";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const evt = await verifyWebhook(req);

    // Do something with payload
    // For this guide, log payload to console
    const eventType = evt.type;
    console.log("Check: ", eventType);
    if (eventType === "user.created") {
      const { id, username, email_addresses, image_url } = evt.data;
      const user = await createUser({
        clerkId: id,
        email: email_addresses[0].email_address,
        name: username!,
        username: username!,
        avatar: image_url,
      });
      return NextResponse.json({ message: "User created successfully", user });
    }

    return new Response("Webhook received", { status: 200 });
  } catch (err) {
    console.error("Error verifying webhook:", err);
    return new Response("Error verifying webhook", { status: 400 });
  }
}
