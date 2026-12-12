import CourseUpdate from "@/components/course/CourseUpdate";
import Heading from "@/components/typography/Heading";
import { getCourseBySlug } from "@/lib/actions/course.action";

const page = async ({
  searchParams,
}: {
  searchParams: Promise<{ slug?: string }>;
}) => {
  const { slug } = await searchParams;
  if (!slug) {
    return (
      <div>
        <Heading>Cập nhật khóa học</Heading>
        <p className="text-muted-foreground mt-4 text-sm">
          Không tìm thấy đường dẫn khóa học.
        </p>
      </div>
    );
  }

  const course = await getCourseBySlug({ slug });
  if (!course.success || !course.data) {
    return (
      <div>
        <Heading>Cập nhật khóa học</Heading>
        <p className="text-muted-foreground mt-4 text-sm">
          Khóa học không tồn tại.
        </p>
      </div>
    );
  }

  return (
    <div>
      <Heading>Cập nhật khóa học</Heading>
      <CourseUpdate course={course.data} />
    </div>
  );
};

export default page;
