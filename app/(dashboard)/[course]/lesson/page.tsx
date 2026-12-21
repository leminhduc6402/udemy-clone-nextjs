import { Button } from "@/components/ui/button";
import { getCourseBySlug } from "@/lib/actions/course.action";
import { getLessonBySlug } from "@/lib/actions/lesson.action";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";

type LessonPageProps = {
  params: Promise<{
    course: string;
  }>;
  searchParams: Promise<{
    slug?: string;
  }>;
};

export default async function LessonPage({
  params,
  searchParams,
}: LessonPageProps) {
  const [{ course }, { slug }] = await Promise.all([params, searchParams]);
  const findCourse = await getCourseBySlug({ slug: course });
  if (!course || !slug || !findCourse?.data) {
    notFound();
  }
  const lessonDetail = await getLessonBySlug({
    slug,
    course: findCourse?.data?._id,
  });
  const videoId = lessonDetail?.data?.video_url?.split("v=").at(-1);
  return (
    <div className="grid min-h-screen gap-10 lg:grid-cols-[2fr_1fr]">
      <div>
        <div className="relative mb-5 aspect-video">
          <iframe
            className="h-full w-full object-fill"
            src={`https://www.youtube.com/embed/${videoId}`}
          ></iframe>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex gap-3">
            <Button className="size-10 p-3">
              <ArrowLeft />
            </Button>
            <Button className="size-10 p-3">
              <ArrowRight />
            </Button>
          </div>
          <div></div>
        </div>
      </div>
      <div></div>
    </div>
  );
}
