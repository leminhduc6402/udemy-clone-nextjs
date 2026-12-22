"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { io } from "next/cache";

import Course from "@/database/course.model";
import Lecture from "@/database/lecture.model";
import Lesson from "@/database/lesson.model";
import User from "@/database/user.model";
import { connectToDatabase } from "@/lib/mongoose";
import type {
  TActionResult,
  TCourseItem,
  TCreateCourse,
  TUpdateCourse,
} from "@/types";

export async function getAllCourse() {
  try {
    await io();
    await connectToDatabase();

    const courses = await Course.find();
    return {
      success: true,
      data: JSON.parse(JSON.stringify(courses)) as TCourseItem[],
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Lấy danh sách khóa học thất bại",
    };
  }
}

export async function getCourseBySlug({ slug }: { slug: string }) {
  try {
    await io();
    await connectToDatabase();

    const course = await Course.findOne({ slug }).populate({
      path: "lectures",
      model: Lecture,
      select: "_id title order lessons",
      match: { _destroy: false },
      populate: {
        path: "lessons",
        model: Lesson,
        select: "_id title slug course order duration video_url content type",
        match: { _destroy: false },
      },
    });
    return {
      success: true,
      data: JSON.parse(JSON.stringify(course)) as TCourseItem,
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Lấy khóa học thất bại",
    };
  }
}

export async function createCourse(
  data: TCreateCourse
): Promise<TActionResult<TCourseItem>> {
  try {
    await io();
    const { userId } = await auth();
    if (!userId) {
      return { success: false, message: "Bạn chưa đăng nhập" };
    }

    await connectToDatabase();

    const currentUser = await User.findOne({ clerkId: userId });
    if (!currentUser) {
      return { success: false, message: "Không tìm thấy tài khoản người dùng" };
    }

    const existCourse = await Course.findOne({ slug: data.slug });
    if (existCourse) {
      return {
        success: false,
        message: "Đường dẫn khóa học đã tồn tại!",
      };
    }

    const newCourse = await Course.create({
      ...data,
      author: currentUser._id,
      price: 0,
      sale_price: 0,
    });

    revalidatePath("/manage/courses");

    return {
      success: true,
      data: JSON.parse(JSON.stringify(newCourse)) as TCourseItem,
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Tạo khóa học thất bại",
    };
  }
}

export async function updateCourse(
  params: TUpdateCourse
): Promise<TActionResult<TCourseItem>> {
  try {
    await io();
    const { userId } = await auth();
    if (!userId) {
      return { success: false, message: "Bạn chưa đăng nhập" };
    }

    await connectToDatabase();

    const currentUser = await User.findOne({ clerkId: userId });
    if (!currentUser) {
      return { success: false, message: "Không tìm thấy tài khoản người dùng" };
    }

    const findCourse = await Course.findOne({ slug: params.slug });
    if (!findCourse) {
      return { success: false, message: "Không tìm thấy khóa học" };
    }

    if (String(findCourse.author) !== String(currentUser._id)) {
      return {
        success: false,
        message: "Bạn không có quyền chỉnh sửa khóa học này",
      };
    }

    const updatedCourse = await Course.findOneAndUpdate(
      { slug: params.slug },
      params.updateData,
      { new: true }
    );

    revalidatePath(params.path || "/");

    return {
      success: true,
      data: JSON.parse(JSON.stringify(updatedCourse)) as TCourseItem,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Cập nhật khóa học thất bại",
    };
  }
}
