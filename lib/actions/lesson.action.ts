"use server";

import Course from "@/database/course.model";
import { connectToDatabase } from "../mongoose";
import { TCreateLesson } from "@/types";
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
    findLecture.save();

    revalidatePath(params.path || "/");

    return { success: true, data: JSON.parse(JSON.stringify(newLesson)) };
  } catch (error) {
    console.log(error);
  }
};

// export const updateLesson = async (lessonId: string, data: any) => {
//   try {
//   } catch (error) {
//     console.log(error);
//   }
// };
