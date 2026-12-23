import Image from "next/image";
import Link from "next/link";
import { BookOpen, Clock, Eye, Star } from "lucide-react";
import { TCourseItem } from "@/types";

type CourseItemProps = {
  course: TCourseItem;
  cta?: string;
  url?: string;
  isOwned?: boolean;
};

const CourseItem = ({ course, cta, url, isOwned }: CourseItemProps) => {
  const courseUrl =
    url || (isOwned ? `/${course?.slug}/lesson` : `/courses/${course?.slug}`);
  const ctaLabel = cta || (isOwned ? "Tiếp tục học" : "Xem chi tiết");
  const averageRating =
    course?.rating?.length > 0
      ? Number(
          (
            course.rating.reduce((sum, val) => sum + val, 0) /
            course.rating.length
          ).toFixed(1)
        )
      : 5;

  const courseInfo = [
    {
      title: course?.views || 0,
      icon: <Eye className="size-4 shrink-0" />,
    },
    {
      title: averageRating,
      icon: <Star className="size-4 shrink-0 text-yellow-400" />,
    },
    {
      title: "30h30p",
      icon: <Clock className="size-4 shrink-0" />,
    },
  ];

  return (
    <div className="bg-card text-card-foreground border-border flex h-full flex-col rounded-xl border p-3.5 sm:p-4">
      <Link
        href={`/courses/${course?.slug}`}
        className="relative block aspect-video w-full overflow-hidden rounded-lg"
      >
        {course?.image ? (
          <Image
            src={course.image}
            alt={course?.title || "Course thumbnail"}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
            sizes="(min-width: 1536px) 25vw, (min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
            priority
          />
        ) : (
          <div className="bg-muted text-muted-foreground flex h-full w-full items-center justify-center">
            <BookOpen className="size-10" />
          </div>
        )}
        <span className="absolute top-2.5 right-2.5 rounded-full bg-emerald-500 px-2.5 py-0.5 text-xs font-medium text-white sm:top-3 sm:right-3 sm:px-3 sm:py-1">
          New
        </span>
      </Link>

      <div className="flex flex-1 flex-col pt-3.5 sm:pt-4">
        <Link href={`/courses/${course?.slug}`}>
          <h3 className="text-card-foreground hover:text-primary mb-3 line-clamp-2 text-sm font-semibold transition-colors sm:mb-4 sm:text-base">
            {course?.title}
          </h3>
        </Link>

        <div className="mt-auto flex flex-col gap-3">
          <div className="text-muted-foreground flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              {courseInfo.map((item, index) => (
                <div key={index} className="flex items-center gap-1.5">
                  {item.icon}
                  <span>{item.title}</span>
                </div>
              ))}
            </div>
            <span className="text-primary shrink-0 text-sm font-bold sm:text-base">
              {(course?.price ?? 0).toLocaleString("vi-VN")}đ
            </span>
          </div>

          <Link
            href={courseUrl}
            className="bg-primary hover:bg-primary/90 flex w-full items-center justify-center rounded-lg py-2.5 text-sm font-semibold text-white transition-colors sm:py-3 sm:text-base"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseItem;
