import CourseUpdate from "@/components/course/CourseUpdate";
import Heading from "@/components/typography/Heading";
import { getCourseBySlug } from "@/lib/actions/course.action";
import { Suspense } from "react";

async function CourseUpdateContent({
  searchParams,
}: {
  searchParams: Promise<{ slug?: string }>;
}) {
  const { slug } = await searchParams;
  if (!slug) {
    return (
      <p className="text-muted-foreground mt-4 text-sm">
        Không tìm thấy đường dẫn khóa học.
      </p>
    );
  }

  const course = await getCourseBySlug({ slug });
  if (!course.success || !course.data) {
    return (
      <p className="text-muted-foreground mt-4 text-sm">
        Khóa học không tồn tại.
      </p>
    );
  }

  return <CourseUpdate key={course.data._id} course={course.data} />;
}

export default function CourseUpdatePage({
  searchParams,
}: {
  searchParams: Promise<{ slug?: string }>;
}) {
  return (
    <div>
      <Heading>Cập nhật khóa học</Heading>
      <Suspense
        fallback={
          <p className="text-muted-foreground mt-4 text-sm">
            Đang tải thông tin khóa học...
          </p>
        }
      >
        <CourseUpdateContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
