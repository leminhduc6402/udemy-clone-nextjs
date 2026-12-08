import "server-only";

import { io } from "next/cache";

import Course from "@/database/course.model";
import { connectToDatabase } from "@/lib/mongoose";
import type { TCourseItem } from "@/types";

/**
 * Fetches a single course by its slug for Server Components.
 */
export async function getCourseBySlug(
  slug: string
): Promise<TCourseItem | null> {
  if (!slug) return null;

  await io();
  await connectToDatabase();

  const course = await Course.findOne({ slug, _destroy: false }).lean();
  if (!course) return null;

  return JSON.parse(JSON.stringify(course)) as TCourseItem;
}
