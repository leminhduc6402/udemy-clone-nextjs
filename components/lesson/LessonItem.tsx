"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "@/components/ui/toast";
import { createHistory } from "@/lib/actions/history.action";
import type { TLessonItem } from "@/types";
import { cn } from "cn";
import { CirclePlay, Clock } from "lucide-react";
import Link from "next/link";
import { useOptimistic, useTransition } from "react";

type LessonItemProps = {
  lesson: TLessonItem;
  course: string;
  url?: string;
  isActive?: boolean;
  isChecked?: boolean;
};

const LessonItem = ({
  lesson,
  course,
  url,
  isActive,
  isChecked,
}: LessonItemProps) => {
  const [isPending, startTransition] = useTransition();
  const [optimisticChecked, setOptimisticChecked] = useOptimistic(
    Boolean(isChecked)
  );

  const handleCompleteLesson = (nextChecked: boolean) => {
    startTransition(async () => {
      setOptimisticChecked(nextChecked);
      try {
        const res = await createHistory({
          course: lesson.course,
          lesson: lesson._id,
          checked: nextChecked,
          path: `/${course}/lesson`,
        });

        if (!res?.success) {
          toast.add({
            title: "Không thể cập nhật tiến độ",
            description: res?.message || "Đã có lỗi xảy ra, vui lòng thử lại.",
            type: "error",
          });
          return;
        }
        toast.add({
          title: nextChecked
            ? "Đã hoàn thành bài học"
            : "Đã bỏ đánh dấu hoàn thành",
          description:
            lesson.title || "Tiến độ học tập của bạn đã được cập nhật.",
          type: "success",
        });
      } catch (error) {
        toast.add({
          title: "Không thể cập nhật tiến độ",
          description:
            error instanceof Error
              ? error.message
              : "Đã có lỗi xảy ra, vui lòng thử lại.",
          type: "error",
        });
      }
    });
  };

  return (
    <div
      className={cn(
        "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors",
        isActive
          ? "bg-primary/10 text-primary font-semibold"
          : "text-foreground hover:bg-muted/60"
      )}
    >
      {url && (
        <Checkbox
          checked={optimisticChecked}
          disabled={isPending}
          onCheckedChange={handleCompleteLesson}
          className="border-muted-foreground/50 cursor-pointer"
          aria-label={`Đánh dấu hoàn thành bài ${lesson.title}`}
        />
      )}
      <Link
        href={url || `/${course}/lesson?slug=${lesson.slug}`}
        className="flex min-w-0 flex-1 items-center justify-between gap-2.5 no-underline!"
      >
        <div className="flex min-w-0 items-center gap-2">
          <CirclePlay
            className={cn(
              "size-4 shrink-0",
              isActive ? "text-primary" : "text-muted-foreground"
            )}
          />
          <span
            className={cn(
              "truncate",
              optimisticChecked && !isActive && "text-muted-foreground"
            )}
          >
            {lesson.order || 0 + 1}. {lesson.title}
          </span>
        </div>
        {(lesson.duration ?? 0) > 0 && (
          <span className="text-muted-foreground flex shrink-0 items-center gap-1 text-xs tabular-nums">
            <Clock className="size-3" />
            {lesson.duration}p
          </span>
        )}
      </Link>
    </div>
  );
};

export default LessonItem;
