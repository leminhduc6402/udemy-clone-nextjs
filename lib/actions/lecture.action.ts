"use server";
import Course from "@/database/course.model";
import Lecture from "@/database/lecture.model";
import { connectToDatabase } from "../mongoose";
import { TCreateLecture, TUpdateLecture } from "@/types";
import { revalidatePath } from "next/cache";

export async function createLecture(params: TCreateLecture) {
  try {
    await connectToDatabase();
    const findCourse = await Course.findById(params.course);
    if (!findCourse) return;

    const newLecture = await Lecture.create(params);
    findCourse.lectures.push(newLecture._id);

    findCourse.save();
    revalidatePath(params.path || "/");

    return {
      success: true,
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Có lỗi xảy ra",
    };
  }
}
export async function updateLecture(params: TUpdateLecture) {
  try {
    await connectToDatabase();
    await Lecture.findByIdAndUpdate(params.lectureId, params.updateData, {
      new: true,
    });
    revalidatePath(params.updateData.path || "/");
    return {
      success: true,
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Có lỗi xảy ra",
    };
  }
}
