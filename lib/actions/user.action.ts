"use server";

import User from "@/database/user.model";
import { TCreateUser } from "@/types";
import { connectToDatabase } from "../mongoose";

export default async function createUser(params: TCreateUser) {
  try {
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
