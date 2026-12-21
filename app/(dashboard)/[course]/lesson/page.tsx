import LessonNavigation from "@/components/lesson/LessonNavigation";
import LessonSidebar from "@/components/lesson/LessonSidebar";
import Heading from "@/components/typography/Heading";
import { getCourseBySlug } from "@/lib/actions/course.action";
import { getLessonBySlug } from "@/lib/actions/lesson.action";
import { BookOpen, Clock, Layers } from "lucide-react";
import Link from "next/link";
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
    course: findCourse.data._id,
  });
  if (!lessonDetail?.data) {
    notFound();
  }
  const lesson = lessonDetail.data;
  const videoId = lesson.video_url?.split("v=").at(-1);
  const lectures = findCourse.data.lectures || [];
  const allLessons = lectures.flatMap((lecture) => lecture.lessons || []);
  // Find previous lesson and next lesson
  const currentLessonIndex = allLessons.findIndex(
    (item) => item._id === lesson._id
  );
  const currentLecture = lectures.find((lecture) =>
    lecture.lessons?.some((item) => item._id === lesson._id)
  );
  const prevLesson =
    currentLessonIndex > 0 ? allLessons[currentLessonIndex - 1] : null;
  const nextLesson =
    currentLessonIndex >= 0 && currentLessonIndex < allLessons.length - 1
      ? allLessons[currentLessonIndex + 1]
      : null;

  return (
    <div>
      <Heading className="mb-5">{findCourse.data.title}</Heading>
      <div className="grid min-h-screen gap-10 lg:grid-cols-[2fr_1fr]">
        <div>
          <div className="border-border bg-card relative mb-5 aspect-video overflow-hidden rounded-xl border shadow-2xs">
            {videoId ? (
              <iframe
                className="h-full w-full object-fill"
                src={`https://www.youtube.com/embed/${videoId}`}
                title={lesson.title || "Video bài học"}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            ) : (
              <div className="text-muted-foreground flex h-full w-full items-center justify-center text-sm">
                Bài học này chưa có video.
              </div>
            )}
          </div>

          <div className="mb-6 flex items-center justify-between gap-4">
            <LessonNavigation
              prevLesson={
                prevLesson ? `/${course}/lesson?slug=${prevLesson.slug}` : ""
              }
              nextLesson={
                nextLesson ? `/${course}/lesson?slug=${nextLesson.slug}` : ""
              }
            />
            {currentLessonIndex >= 0 && (
              <span className="text-muted-foreground text-sm font-medium tabular-nums">
                Bài {currentLessonIndex + 1} / {allLessons.length}
              </span>
            )}
          </div>

          <div className="mb-6 space-y-3">
            <div className="text-muted-foreground flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium">
              <Link
                href={`/courses/${course}`}
                className="hover:text-primary flex items-center gap-1.5 transition-colors"
              >
                <BookOpen className="size-3.5" />
                <span>{findCourse.data.title}</span>
              </Link>
              {currentLecture && (
                <span className="flex items-center gap-1.5">
                  <Layers className="size-3.5" />
                  <span>{currentLecture.title}</span>
                </span>
              )}
              {(lesson.duration ?? 0) > 0 && (
                <span className="flex items-center gap-1.5 tabular-nums">
                  <Clock className="size-3.5" />
                  <span>{lesson.duration} phút</span>
                </span>
              )}
            </div>

            <h1 className="text-foreground text-xl font-bold tracking-tight lg:text-2xl">
              {lesson.title}
            </h1>
          </div>

          <div className="border-border bg-card rounded-xl border p-5 shadow-2xs">
            <h2 className="text-foreground mb-3 text-base font-bold">
              Nội dung bài học
            </h2>
            {lesson.content ? (
              <div
                className="text-muted-foreground [&_a]:text-primary [&_blockquote]:border-primary/50 [&_code]:bg-muted [&_h1]:text-foreground [&_h2]:text-foreground [&_h3]:text-foreground [&_pre]:bg-muted space-y-3 text-sm leading-relaxed [&_a]:underline [&_blockquote]:border-l-3 [&_blockquote]:pl-3 [&_blockquote]:italic [&_code]:rounded [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs [&_h1]:text-xl [&_h1]:font-bold [&_h2]:mt-4 [&_h2]:text-lg [&_h2]:font-bold [&_h3]:mt-3 [&_h3]:text-base [&_h3]:font-semibold [&_ol]:list-decimal [&_ol]:pl-5 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:p-3 [&_ul]:list-disc [&_ul]:pl-5"
                dangerouslySetInnerHTML={{ __html: lesson.content }}
              />
            ) : (
              <p className="text-muted-foreground text-sm">
                Bài học này chưa có nội dung chi tiết.
              </p>
            )}
          </div>
        </div>
        <div>
          <LessonSidebar
            course={course}
            lectures={lectures}
            currentLessonSlug={slug}
          />
        </div>
      </div>
    </div>
  );
}
