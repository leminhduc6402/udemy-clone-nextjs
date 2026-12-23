"use server";

import History, { IHistory } from "@/database/history.model";
import User from "@/database/user.model";
import { TCreateHistory } from "@/types";
import { auth } from "@clerk/nextjs/server";
import { connectToDatabase } from "../mongoose";
import { revalidatePath } from "next/cache";

export async function createHistory(params: TCreateHistory) {
  try {
    await connectToDatabase();
    const { userId } = await auth();
    if (!userId) {
      return {
        success: false,
        message: "Vui lòng đăng nhập để lưu tiến độ.",
      };
    }
    if (!params.course || !params.lesson) {
      return {
        success: false,
        message: "Thiếu thông tin khóa học hoặc bài học.",
      };
    }

    const findUser = await User.findOne({ clerkId: userId });
    if (!findUser) {
      return {
        success: false,
        message: "Không tìm thấy thông tin người dùng.",
      };
    }

    const filter = {
      course: params.course,
      lesson: params.lesson,
      user: findUser._id,
    };

    if (params.checked) {
      await History.findOneAndUpdate(
        filter,
        { $setOnInsert: filter },
        { upsert: true }
      );
    } else {
      await History.deleteMany(filter);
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
    await connectToDatabase();
    const { userId } = await auth();
    if (!userId) return [];
    const findUser = await User.findOne({ clerkId: userId });
    if (!findUser) return [];
    const histories = await History.find({
      course: params.course,
      user: findUser._id,
    });
    return histories;
  } catch (error) {
    console.log(error);
  }
}
