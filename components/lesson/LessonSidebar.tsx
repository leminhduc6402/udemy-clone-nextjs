import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { IHistory } from "@/database/history.model";
import type { TLectureItem } from "@/types";
import LessonItem from "./LessonItem";

type LessonSidebarProps = {
  course: string;
  lectures: TLectureItem[];
  currentLessonSlug: string;
  histories: IHistory[];
};

const LessonSidebar = ({
  course,
  lectures,
  currentLessonSlug,
  histories,
}: LessonSidebarProps) => {
  const totalLessons = lectures.reduce(
    (sum, lecture) => sum + (lecture.lessons?.length || 0),
    0
  );

  const activeLectureId =
    lectures.find((lecture) =>
      lecture.lessons?.some((lesson) => lesson.slug === currentLessonSlug)
    )?._id ?? lectures[0]?._id;

  return (
    <aside className="xl:sticky xl:top-5 xl:max-h-[calc(100vh-2.5rem)] xl:overflow-y-auto xl:pr-1">
      <div className="mb-3 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-foreground text-base font-bold sm:text-lg">
            Nội dung khóa học
          </h2>
          <span className="text-muted-foreground text-xs font-medium">
            {lectures.length} chương • {totalLessons} bài
          </span>
        </div>
      </div>

      {lectures.length > 0 ? (
        <Accordion
          multiple
          defaultValue={activeLectureId ? [activeLectureId] : []}
          className="flex flex-col gap-3"
        >
          {lectures.map((lecture, lectureIndex) => {
            const lessonCount = lecture.lessons?.length || 0;

            return (
              <AccordionItem key={lecture._id} value={lecture._id}>
                <AccordionTrigger className="py-3.5 text-sm">
                  <div className="flex w-full items-center justify-between gap-2 pr-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="bg-primary/10 text-primary flex size-6 shrink-0 items-center justify-center rounded-md text-xs font-bold tabular-nums">
                        {String(lectureIndex + 1).padStart(2, "0")}
                      </span>
                      <span className="text-foreground line-clamp-1 font-semibold">
                        {lecture.title}
                      </span>
                    </div>
                    <span className="text-muted-foreground shrink-0 text-xs font-medium">
                      {lessonCount} bài
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-2 pb-2.5">
                  {lecture.lessons && lecture.lessons.length > 0 ? (
                    <div className="flex flex-col gap-1">
                      {lecture.lessons.map((lesson) => (
                        <LessonItem
                          key={lesson._id}
                          lesson={lesson}
                          course={course}
                          url={
                            !course
                              ? ""
                              : `/${course}/lesson?slug=${lesson.slug}`
                          }
                          isActive={lesson.slug === currentLessonSlug}
                          isChecked={histories.some(
                            (el) =>
                              el.lesson.toString() === lesson._id.toString()
                          )}
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground py-2 text-center text-xs">
                      Chưa có bài học nào trong chương này.
                    </p>
                  )}
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      ) : (
        <div className="border-border bg-card text-muted-foreground rounded-xl border p-5 text-center text-sm">
          Chưa có nội dung khóa học.
        </div>
      )}
    </aside>
  );
};

export default LessonSidebar;
