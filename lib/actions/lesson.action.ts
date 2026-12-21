"use server";

import Course from "@/database/course.model";
import { connectToDatabase } from "../mongoose";
import { TCreateLesson, TLessonItem, TUpdateLesson } from "@/types";
import Lecture from "@/database/lecture.model";
import Lesson from "@/database/lesson.model";
import { revalidatePath } from "next/cache";

export const createLesson = async (params: TCreateLesson) => {
  try {
    await connectToDatabase();

    const findCourse = await Course.findById(params.course);
    if (!findCourse) {
      return { success: false, message: "Course not found" };
    }

    const findLecture = await Lecture.findById(params.lecture);
    if (!findLecture) {
      return { success: false, message: "Lecture not found" };
    }

    const newLesson = await Lesson.create(params);
    findLecture.lessons.push(newLesson._id);
    await findLecture.save();

    revalidatePath(params.path || "/");

    return { success: true, data: JSON.parse(JSON.stringify(newLesson)) };
  } catch (error) {
    console.log(error);
  }
};

export const updateLesson = async (params: TUpdateLesson) => {
  try {
    await connectToDatabase();
    await Lesson.findByIdAndUpdate(params.lessonId, params.updateData, {
      new: true,
    });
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
};

export const getLessonBySlug = async ({
  slug,
  course,
}: {
  slug: string;
  course: string;
}) => {
  try {
    await connectToDatabase();
    const lesson = await Lesson.findOne({ slug, course });
    return {
      success: true,
      data: JSON.parse(JSON.stringify(lesson)) as TLessonItem,
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Có lỗi xảy ra",
    };
  }
};
