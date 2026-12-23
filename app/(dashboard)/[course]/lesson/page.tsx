import LessonNavigation from "@/components/lesson/LessonNavigation";
import LessonSidebar from "@/components/lesson/LessonSidebar";
import Heading from "@/components/typography/Heading";
import { getCourseBySlug } from "@/lib/actions/course.action";
import { getHistoriesByCourse } from "@/lib/actions/history.action";
import { getUserInfo } from "@/lib/actions/user.action";
import { extractYoutubeId } from "@/lib/utils";
import { EUserRole } from "@/types/enum";
import { auth } from "@clerk/nextjs/server";
import { BookOpen, Clock, Layers } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

type LessonPageProps = {
  params: Promise<{
    course: string;
  }>;
  searchParams: Promise<{
    slug?: string;
  }>;
};

export async function generateMetadata({
  params,
  searchParams,
}: LessonPageProps): Promise<Metadata> {
  const [{ course }, { slug }] = await Promise.all([params, searchParams]);
  if (!course) {
    return { title: "Bài học" };
  }

  const findCourse = await getCourseBySlug({ slug: course });
  if (!findCourse?.data) {
    return { title: "Không tìm thấy khóa học" };
  }

  const allLessons = (findCourse.data.lectures || []).flatMap(
    (lecture) => lecture.lessons || []
  );
  const currentLesson = slug
    ? allLessons.find((item) => item.slug === slug)
    : allLessons[0];

  return {
    title: currentLesson?.title
      ? `${currentLesson.title} | ${findCourse.data.title}`
      : findCourse.data.title,
  };
}

export default async function LessonPage({
  params,
  searchParams,
}: LessonPageProps) {
  const [{ userId }, { course }, { slug }] = await Promise.all([
    auth(),
    params,
    searchParams,
  ]);

  if (!userId) {
    redirect("/sign-in");
  }

  if (!course) {
    notFound();
  }

  const [findUser, findCourse] = await Promise.all([
    getUserInfo({ userId }),
    getCourseBySlug({ slug: course }),
  ]);

  if (!findUser.success || !findUser.data) {
    redirect("/sign-in");
  }

  if (!findCourse?.data) {
    notFound();
  }

  const isEnrolledCourse =
    findUser.data.role === EUserRole.ADMIN ||
    findCourse.data.author === findUser.data._id ||
    findUser.data.courses?.some((item) => item === findCourse.data?._id);

  if (!isEnrolledCourse) {
    redirect(`/courses/${course}`);
  }

  const lectures = findCourse.data.lectures || [];
  const allLessons = lectures.flatMap((lecture) => lecture.lessons || []);
  const histories = await getHistoriesByCourse({
    course: findCourse.data._id,
  });

  if (!slug) {
    const completedIds = new Set(
      (histories ?? []).map((item) => item.lesson.toString())
    );
    const resumeLesson =
      allLessons.find((item) => !completedIds.has(item._id.toString())) ??
      allLessons[0];
    if (!resumeLesson?.slug) {
      notFound();
    }
    redirect(`/${course}/lesson?slug=${resumeLesson.slug}`);
  }

  const currentLessonIndex = allLessons.findIndex((item) => item.slug === slug);
  const lesson = currentLessonIndex >= 0 ? allLessons[currentLessonIndex] : null;
  if (!lesson) {
    notFound();
  }

  const videoId = extractYoutubeId(lesson.video_url);
  const currentLecture = lectures.find((lecture) =>
    lecture.lessons?.some((item) => item._id === lesson._id)
  );
  const prevLesson =
    currentLessonIndex > 0 ? allLessons[currentLessonIndex - 1] : null;
  const nextLesson =
    currentLessonIndex < allLessons.length - 1
      ? allLessons[currentLessonIndex + 1]
      : null;

  return (
    <div className="pb-16 lg:pb-6">
      <Heading className="mb-4 text-xl sm:text-2xl lg:mb-5">
        {findCourse.data.title}
      </Heading>
      <div className="grid grid-cols-1 items-start gap-6 lg:gap-8 xl:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)]">
        <div className="min-w-0">
          <div className="border-border bg-card relative mb-4 aspect-video overflow-hidden rounded-xl border shadow-2xs sm:mb-5">
            {videoId ? (
              <iframe
                className="h-full w-full object-fill"
                src={`https://www.youtube.com/embed/${videoId}`}
                title={lesson.title || "Video bài học"}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            ) : (
              <div className="text-muted-foreground flex h-full w-full items-center justify-center p-4 text-center text-sm">
                Bài học này chưa có video.
              </div>
            )}
          </div>

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-6">
            <LessonNavigation
              prevLesson={
                prevLesson ? `/${course}/lesson?slug=${prevLesson.slug}` : ""
              }
              nextLesson={
                nextLesson ? `/${course}/lesson?slug=${nextLesson.slug}` : ""
              }
            />
            {currentLessonIndex >= 0 && (
              <span className="text-muted-foreground text-xs font-medium tabular-nums sm:text-sm">
                Bài {currentLessonIndex + 1} / {allLessons.length}
              </span>
            )}
          </div>

          <div className="mb-5 space-y-2.5 sm:mb-6 sm:space-y-3">
            <div className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium sm:gap-x-4">
              <Link
                href={`/courses/${course}`}
                className="hover:text-primary flex max-w-full items-center gap-1.5 transition-colors"
              >
                <BookOpen className="size-3.5 shrink-0" />
                <span className="truncate">{findCourse.data.title}</span>
              </Link>
              {currentLecture && (
                <span className="flex max-w-full items-center gap-1.5">
                  <Layers className="size-3.5 shrink-0" />
                  <span className="truncate">{currentLecture.title}</span>
                </span>
              )}
              {(lesson.duration ?? 0) > 0 && (
                <span className="flex shrink-0 items-center gap-1.5 tabular-nums">
                  <Clock className="size-3.5 shrink-0" />
                  <span>{lesson.duration} phút</span>
                </span>
              )}
            </div>

            <h1 className="text-foreground text-lg font-bold tracking-tight sm:text-xl lg:text-2xl">
              {lesson.title}
            </h1>
          </div>

          <div className="border-border bg-card rounded-xl border p-4 shadow-2xs sm:p-5">
            <h2 className="text-foreground mb-3 text-sm font-bold sm:text-base">
              Nội dung bài học
            </h2>
            {lesson.content ? (
              <div
                className="text-muted-foreground [&_a]:text-primary [&_blockquote]:border-primary/50 [&_code]:bg-muted [&_h1]:text-foreground [&_h2]:text-foreground [&_h3]:text-foreground [&_pre]:bg-muted space-y-3 overflow-hidden text-sm leading-relaxed wrap-break-word [&_a]:underline [&_blockquote]:border-l-3 [&_blockquote]:pl-3 [&_blockquote]:italic [&_code]:rounded [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs [&_h1]:text-lg [&_h1]:font-bold sm:[&_h1]:text-xl [&_h2]:mt-4 [&_h2]:text-base [&_h2]:font-bold sm:[&_h2]:text-lg [&_h3]:mt-3 [&_h3]:text-sm [&_h3]:font-semibold sm:[&_h3]:text-base [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-lg [&_ol]:list-decimal [&_ol]:pl-5 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:p-3 [&_table]:block [&_table]:overflow-x-auto [&_ul]:list-disc [&_ul]:pl-5"
                dangerouslySetInnerHTML={{ __html: lesson.content }}
              />
            ) : (
              <p className="text-muted-foreground text-sm">
                Bài học này chưa có nội dung chi tiết.
              </p>
            )}
          </div>
        </div>
        <div className="min-w-0">
          <LessonSidebar
            course={course}
            lectures={lectures}
            currentLessonSlug={slug}
            histories={histories ?? []}
          />
        </div>
      </div>
    </div>
  );
}
