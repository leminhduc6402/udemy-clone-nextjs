"use server";

import User from "@/database/user.model";
import { TCreateUser } from "@/types";
import { connectToDatabase } from "../mongoose";
import { io } from "next/cache";

export async function createUser(params: TCreateUser) {
  try {
    await io();

    await connectToDatabase();
    const newUser = await User.create(params);
    return {
      success: true,
      data: JSON.parse(JSON.stringify(newUser)),
    };
  } catch (error) {
    console.log("createUser error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to create user",
    };
  }
}

export async function getUserInfo({ userId }: { userId: string }) {
  try {
    await io();
    await connectToDatabase();

    const user = await User.findOne({ clerkId: userId });
    return {
      success: true,
      data: JSON.parse(JSON.stringify(user)),
    };
  } catch (error) {
    console.log("getUserInfo error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to get user info",
    };
  }
}
