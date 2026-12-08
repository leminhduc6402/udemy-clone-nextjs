import CourseUpdate from "@/components/course/CourseUpdate";
import Heading from "@/components/typography/Heading";
import { getCourseBySlug } from "@/lib/queries/course.query";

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
        <p className="mt-4 text-sm text-muted-foreground">
          Không tìm thấy đường dẫn khóa học.
        </p>
      </div>
    );
  }

  const course = await getCourseBySlug(slug);
  if (!course) {
    return (
      <div>
        <Heading>Cập nhật khóa học</Heading>
        <p className="mt-4 text-sm text-muted-foreground">
          Khóa học không tồn tại.
        </p>
      </div>
    );
  }

  return (
    <div>
      <Heading>Cập nhật khóa học</Heading>
      <CourseUpdate course={course} />
    </div>
  );
};

export default page;
