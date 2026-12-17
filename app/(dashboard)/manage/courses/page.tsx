import CourseManage from "@/components/course/CourseManage";
import { getAllCourse } from "@/lib/actions/course.action";

const page = async () => {
  const courses = await getAllCourse();
  return <CourseManage courses={courses.data || []} />;
};

export default page;
