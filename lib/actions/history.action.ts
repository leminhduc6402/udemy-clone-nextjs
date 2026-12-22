"use server";

import History, { IHistory } from "@/database/history.model";
import User from "@/database/user.model";
import { TCreateHistory } from "@/types";
import { auth } from "@clerk/nextjs/server";
import { connectToDatabase } from "../mongoose";
import { revalidatePath } from "next/cache";

export async function createHistory(params: TCreateHistory) {
  try {
    connectToDatabase();
    const { userId } = await auth();
    const findUser = await User.findOne({ clerkId: userId });
    if (!findUser) return;
    if (params.checked) {
      await History.create({
        course: params.course,
        lesson: params.lesson,
        user: findUser._id,
      });
    } else {
      await History.findOneAndDelete({
        course: params.course,
        lesson: params.lesson,
        user: findUser._id,
      });
    }
    revalidatePath(params.path || "/");
    return {
      success: true,
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Đã có lỗi xảy ra",
    };
  }
}
export async function getHistoriesByCourse(params: {
  course: string;
}): Promise<IHistory[] | undefined> {
  try {
    connectToDatabase();
    const histories = await History.find({
      course: params.course,
    });
    return histories;
  } catch (error) {
    console.log(error);
  }
}
