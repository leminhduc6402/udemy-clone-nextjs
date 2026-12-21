"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

const LessonNavigation = ({
  nextLesson,
  prevLesson,
}: {
  nextLesson: string;
  prevLesson: string;
}) => {
  const router = useRouter();

  return (
    <div className="flex gap-3">
      <Button
        type="button"
        className="size-10 p-3"
        disabled={!prevLesson}
        onClick={() => {
          if (prevLesson) router.push(prevLesson);
        }}
      >
        <ArrowLeft />
      </Button>
      <Button
        type="button"
        className="size-10 p-3"
        disabled={!nextLesson}
        onClick={() => {
          if (nextLesson) router.push(nextLesson);
        }}
      >
        <ArrowRight />
      </Button>
    </div>
  );
};

export default LessonNavigation;
