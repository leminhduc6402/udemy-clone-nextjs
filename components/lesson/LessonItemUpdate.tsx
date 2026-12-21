"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import {
  FormInput,
  FormNumber,
  FormRichText,
  FormWrapper,
} from "@/components/common/form";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { toast } from "@/components/ui/toast";
import { updateLesson } from "@/lib/actions/lesson.action";
import type { TLessonItem } from "@/types";
import Link from "next/link";

const formSchema = z.object({
  slug: z.string().min(1, "Đường dẫn không được để trống"),
  duration: z.number().min(0, "Thời lượng không hợp lệ"),
  video_url: z.string().optional(),
  content: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const LessonItemUpdate = ({
  lesson,
  courseSlug,
}: {
  lesson: TLessonItem;
  courseSlug?: string;
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      slug: lesson.slug ?? "",
      duration: lesson.duration ?? 0,
      video_url: lesson.video_url ?? "",
      content: lesson.content ?? "",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsSubmitting(true);
    try {
      const res = await updateLesson({
        lessonId: lesson._id,
        updateData: {
          slug: values.slug.trim(),
          duration: values.duration,
          video_url: values.video_url?.trim() || "",
          content: values.content || "",
        },
        path: courseSlug
          ? `/manage/courses/update-content?slug=${courseSlug}`
          : "/",
      });

      if (!res?.success) {
        toast.add({
          title: "Cập nhật bài học thất bại",
          description: res?.message || "Đã có lỗi xảy ra.",
          type: "error",
        });
        return;
      }

      toast.add({
        title: "Cập nhật bài học thành công",
        type: "success",
      });
    } catch (error) {
      toast.add({
        title: "Cập nhật bài học thất bại",
        description:
          error instanceof Error ? error.message : "Đã có lỗi xảy ra.",
        type: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <FormWrapper
      form={form}
      onSubmit={onSubmit}
      className="flex flex-col gap-6 pt-2"
    >
      <FieldGroup className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <FormInput
          name="slug"
          label="Đường dẫn"
          placeholder="bai-1-tong-quan"
          required
        />
        <FormNumber
          name="duration"
          label="Thời lượng (phút)"
          placeholder="0"
          min={0}
        />
        <FormInput
          name="video_url"
          label="Video URL"
          placeholder="https://youtube.com/watch?v=..."
        />
      </FieldGroup>

      <FormRichText
        name="content"
        label="Nội dung bài học"
        placeholder="Nhập nội dung, ghi chú hoặc tài liệu cho bài học..."
      />

      <div className="flex items-center justify-end gap-4">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Đang cập nhật..." : "Cập nhật"}
        </Button>
        <Link href="/" className="text-sm text-slate-500 no-underline!">
          Xem trước
        </Link>
      </div>
    </FormWrapper>
  );
};

export default LessonItemUpdate;
