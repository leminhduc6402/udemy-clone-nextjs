"use client";

import createUser from "@/lib/actions/user.action";
import { Button } from "./ui/button";

export const TestButton = () => {
  const handleCreateUser = async () => {
    const result = await createUser({
      clerkId: "clerk_123123",
      email_address: "ducprotc456@gmail.com",
      username: "username_123123",
    });
    console.log("createUser result:", result);
  };

  return <Button onClick={handleCreateUser}>Tạo user</Button>;
};
