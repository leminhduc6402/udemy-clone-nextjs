import CourseManage from "@/components/course/CourseManage";
import { getAllCourse } from "@/lib/actions/course.action";
import { Suspense } from "react";

async function CourseListManage() {
  const courses = await getAllCourse(); // Chạy BÊN TRONG ranh giới Suspense
  return <CourseManage courses={courses.data || []} />;
}

export default function page() {
  return (
    <Suspense fallback={<div>Đang tải danh sách khóa học...</div>}>
      <CourseListManage />
    </Suspense>
  );
}
