import NotFound from "@/app/not-found";
import {
  CirclePlay,
  Clock,
  GraduationCap,
  Lock,
  Play,
  Users,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { COURSE_LEVEL_TITLE } from "@/constants";
import { getCourseBySlug } from "@/lib/actions/course.action";
import { TLectureItem } from "@/types";
import { ECourseLevel, ECourseStatus } from "@/types/enum";
import Image from "next/image";

const page = async ({ params }: { params: Promise<{ slug?: string }> }) => {
  const { slug } = await params;
  if (!slug) {
    return (
      <div>
        <p className="text-muted-foreground mt-4 text-sm">
          Không tìm thấy đường dẫn khóa học.
        </p>
      </div>
    );
  }

  const data = await getCourseBySlug({
    slug,
  });

  if (!data.data) return null;
  const course = data.data;
  const lectures = course.lectures || [];
  const totalLessons = lectures.reduce(
    (sum, lecture) => sum + (lecture.lessons?.length || 0),
    0
  );
  const totalDuration = lectures.reduce(
    (sum, lecture) =>
      sum +
      (lecture.lessons?.reduce(
        (lessonSum, lesson) => lessonSum + (lesson.duration || 0),
        0
      ) || 0),
    0
  );

  const formatDuration = (minutes: number) => {
    if (!minutes) return "0 phút";
    if (minutes < 60) return `${minutes} phút`;
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return remainingMinutes > 0
      ? `${hours} giờ ${remainingMinutes} phút`
      : `${hours} giờ`;
  };

  if (course.status !== ECourseStatus.APPROVED) return <NotFound />;
  const videoId = course.intro_url?.split("v=")[1];

  return (
    <div className="grid min-h-screen items-start gap-5 lg:grid-cols-[2fr_1fr]">
      <div>
        <div className="border-border bg-card relative mb-6 aspect-video overflow-hidden rounded-xl border shadow-2xs">
          {course.intro_url ? (
            <>
              <iframe
                width="853"
                height="480"
                src={`https://www.youtube.com/embed/${videoId}`}
                title="BLACK MYTH WUKONG New Insane Combat Preview and Gameplay Demo | EXCLUSIVE PS5 and PC Launch"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                className="h-full w-full object-fill"
              ></iframe>
            </>
          ) : (
            <Image
              src={course.image || ""}
              alt={course.title || "Course thumbnail"}
              fill
              className="h-full w-full object-cover"
            />
          )}
        </div>
        <h1 className="text-foreground mb-6 text-2xl font-bold tracking-tight lg:text-3xl">
          {course?.title}
        </h1>
        <BoxSection title="Mô tả">
          <div className="border-border bg-card text-muted-foreground rounded-xl border p-5 leading-relaxed shadow-2xs">
            {course?.description || "Chưa có mô tả cho khóa học này."}
          </div>
        </BoxSection>
        <BoxSection title="Thông tin">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <BoxInfo title="Bài học">{totalLessons}</BoxInfo>
            <BoxInfo title="Lượt xem">{course.views ?? 0}</BoxInfo>
            <BoxInfo title="Trình độ">
              {COURSE_LEVEL_TITLE[course.level || ECourseLevel.BEGINNER]}
            </BoxInfo>
            <BoxInfo title="Thời lượng">{formatDuration(totalDuration)}</BoxInfo>
          </div>
        </BoxSection>

        <BoxSection title="Nội dung khóa học">
          <div className="text-muted-foreground mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
            <span>
              <strong className="text-foreground font-semibold">
                {lectures.length}
              </strong>{" "}
              chương
            </span>
            <span>•</span>
            <span>
              <strong className="text-foreground font-semibold">
                {totalLessons}
              </strong>{" "}
              bài học
            </span>
            <span>•</span>
            <span>
              Thời lượng{" "}
              <strong className="text-foreground font-semibold">
                {formatDuration(totalDuration)}
              </strong>
            </span>
          </div>

          {lectures.length > 0 ? (
            <Accordion
              multiple
              defaultValue={lectures[0]?._id ? [lectures[0]._id] : []}
              className="flex flex-col gap-3"
            >
              {lectures.map((lecture: TLectureItem, lectureIndex: number) => {
                const lessonCount = lecture.lessons?.length || 0;
                const chapterDuration =
                  lecture.lessons?.reduce(
                    (sum, lesson) => sum + (lesson.duration || 0),
                    0
                  ) || 0;

                return (
                  <AccordionItem key={lecture._id} value={lecture._id}>
                    <AccordionTrigger>
                      <div className="flex w-full items-center justify-between gap-3 pr-4">
                        <div className="flex items-center gap-3">
                          <span className="bg-primary/10 text-primary flex size-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold tabular-nums">
                            {String(lectureIndex + 1).padStart(2, "0")}
                          </span>
                          <span className="text-foreground font-semibold">
                            {lecture.title}
                          </span>
                        </div>
                        <span className="text-muted-foreground hidden shrink-0 text-xs font-medium whitespace-nowrap sm:inline-block">
                          {lessonCount} bài học
                          {chapterDuration > 0 &&
                            ` • ${formatDuration(chapterDuration)}`}
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      {lecture.lessons && lecture.lessons.length > 0 ? (
                        <div className="divide-border/50 flex flex-col divide-y">
                          {lecture.lessons.map((lesson, lessonIndex) => (
                            <div
                              key={lesson._id}
                              className="hover:bg-muted/50 flex items-center justify-between gap-3 rounded-lg px-2 py-2.5 transition-colors"
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <CirclePlay className="text-primary/80 size-4 shrink-0" />
                                <span className="text-muted-foreground text-xs font-medium tabular-nums">
                                  {lectureIndex + 1}.{lessonIndex + 1}
                                </span>
                                <span className="text-foreground truncate text-sm">
                                  {lesson.title}
                                </span>
                              </div>
                              <div className="text-muted-foreground flex shrink-0 items-center gap-3 text-xs tabular-nums">
                                {(lesson.duration ?? 0) > 0 && (
                                  <span className="flex items-center gap-1">
                                    <Clock className="size-3.5" />
                                    {lesson.duration} phút
                                  </span>
                                )}
                                <Lock className="text-muted-foreground/60 size-3.5 shrink-0" />
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-muted-foreground py-2 text-center text-sm">
                          Chưa có bài học nào trong chương này.
                        </p>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          ) : (
            <div className="border-border bg-card text-muted-foreground rounded-xl border p-6 text-center text-sm">
              Nội dung khóa học đang được cập nhật.
            </div>
          )}
        </BoxSection>

        <BoxSection title="Yêu cầu">
          <div className="flex flex-col gap-2.5">
            {course.info.requirements.map((r: string, index: number) => (
              <div
                key={index}
                className="border-border bg-card text-card-foreground flex items-start gap-3 rounded-lg border px-4 py-3 text-sm shadow-2xs"
              >
                <span className="bg-primary/15 text-primary mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-xs font-bold">
                  {index + 1}
                </span>
                <span className="leading-relaxed">{r}</span>
              </div>
            ))}
          </div>
        </BoxSection>

        <BoxSection title="Lợi ích">
          <div className="flex flex-col gap-2.5">
            {course.info.benefits.map((r: string, index: number) => (
              <div
                key={index}
                className="border-border bg-card text-card-foreground flex items-start gap-3 rounded-lg border px-4 py-3 text-sm shadow-2xs"
              >
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  ✓
                </span>
                <span className="leading-relaxed">{r}</span>
              </div>
            ))}
          </div>
        </BoxSection>

        <BoxSection title="Q.A">
          <Accordion multiple className="gap-3">
            {course.info.qa.map(
              (qa: { question: string; answer: string }, index: number) => (
                <AccordionItem
                  key={index}
                  value={`qa-${index}`}
                  className="border-border bg-card rounded-xl border px-4 shadow-2xs not-last:border-b"
                >
                  <AccordionTrigger className="text-foreground py-4 text-base font-semibold hover:no-underline">
                    {qa.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4 text-sm leading-relaxed">
                    {qa.answer}
                  </AccordionContent>
                </AccordionItem>
              )
            )}
          </Accordion>
        </BoxSection>
      </div>
      <div className="lg:sticky lg:top-6">
        <div className="border-border bg-card text-card-foreground rounded-xl border p-5 shadow-2xs">
          <div className="mb-4 flex items-center gap-2.5">
            <strong className="text-primary text-2xl font-bold">
              {course.price}
            </strong>
            <span className="text-muted-foreground text-sm line-through">
              {course.sale_price}
            </span>
            {course.sale_price > 0 && (
              <span className="bg-primary/10 text-primary ml-auto inline-block rounded-lg px-2.5 py-1 text-xs font-semibold">
                {Math.floor((course.price / course.sale_price) * 100)}%
              </span>
            )}
          </div>
          <h3 className="text-foreground mb-3 text-sm font-semibold">
            Khóa học gồm có:
          </h3>
          <ul className="text-muted-foreground mb-5 flex flex-col gap-2.5 text-sm">
            <li className="flex items-center gap-2.5">
              <Play className="text-primary size-4 shrink-0" />
              <span>30h học</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Play className="text-primary size-4 shrink-0" />
              <span>Video Full HD</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Users className="text-primary size-4 shrink-0" />
              <span>Có nhóm hỗ trợ</span>
            </li>
            <li className="flex items-center gap-2.5">
              <GraduationCap className="text-primary size-4 shrink-0" />
              <span>Tài liệu kèm theo</span>
            </li>
          </ul>
          <Button size="lg" className="w-full font-semibold">
            Mua khóa học
          </Button>
        </div>
      </div>
    </div>
  );
};

function BoxInfo({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-border bg-card text-card-foreground rounded-xl border p-4 shadow-2xs">
      <h4 className="text-muted-foreground mb-1 text-xs font-medium">
        {title}
      </h4>
      <h3 className="text-foreground text-lg font-bold">{children}</h3>
    </div>
  );
}

function BoxSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-8">
      <h2 className="text-foreground mb-4 text-xl font-bold">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export default page;
