import CourseUpdateContent from "@/components/course/CourseUpdateContent";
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
        <Heading>Cập nhật nội dung khóa học</Heading>
        <p className="text-muted-foreground mt-4 text-sm">
          Không tìm thấy đường dẫn khóa học.
        </p>
      </div>
    );
  }

  const findCourse = await getCourseBySlug({ slug });
  if (!findCourse.success || !findCourse.data) {
    return (
      <div>
        <Heading>Cập nhật nội dung khóa học</Heading>
        <p className="text-muted-foreground mt-4 text-sm">
          Không tìm thấy khóa học.
        </p>
      </div>
    );
  }

  return (
    <>
      <Heading className="mb-10">
        Nội dung: <strong>{findCourse.data.title}</strong>
      </Heading>
      <CourseUpdateContent course={findCourse.data} />
    </>
  );
};

export default page;
