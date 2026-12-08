"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import {
  FormArray,
  FormCurrency,
  FormImageUpload,
  FormInput,
  FormNumber,
  FormQAArray,
  FormSelect,
  FormTextarea,
  FormWrapper,
} from "@/components/common/form";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { toast } from "@/components/ui/toast";
import { updateCourse } from "@/lib/actions/course.action";
import type { TCourseItem } from "@/types";
import { ECourseLevel, ECourseStatus } from "@/types/enum";

const formSchema = z.object({
  title: z
    .string()
    .min(10, "Tên khóa học phải có ít nhất 10 ký tự")
    .max(100, "Tên khóa học tối đa 100 ký tự"),
  slug: z.string().min(1, "Đường dẫn không được để trống"),
  price: z.number().min(0, "Giá không hợp lệ"),
  sale_price: z.number().min(0, "Giá khuyến mãi không hợp lệ"),
  description: z.string().optional(),
  image: z.string().optional(),
  intro_url: z.string().optional(),
  views: z.number().min(0, "Số lượt xem không hợp lệ"),
  level: z.nativeEnum(ECourseLevel),
  status: z.nativeEnum(ECourseStatus),
  info: z.object({
    requirement: z.array(z.string()),
    benefits: z.array(z.string()),
    qa: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    ),
  }),
});

type FormValues = z.infer<typeof formSchema>;

const levelOptions = [
  { label: "Cơ bản (Beginner)", value: ECourseLevel.BEGINNER },
  { label: "Trung bình (Intermediate)", value: ECourseLevel.INTERMEDIATE },
  { label: "Nâng cao (Advanced)", value: ECourseLevel.ADVANCED },
];

const statusOptions = [
  { label: "Chờ duyệt", value: ECourseStatus.PENDING },
  { label: "Đã duyệt", value: ECourseStatus.APPROVED },
  { label: "Từ chối", value: ECourseStatus.REJECTED },
];

export default function CourseUpdate({ course }: { course: TCourseItem }) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: course.title ?? "",
      slug: course.slug ?? "",
      price: course.price ?? 0,
      sale_price: course.sale_price ?? 0,
      description: course.description ?? "",
      views: course.views ?? 0,
      image: course.image ?? "",
      intro_url: course.intro_url ?? "",
      level: course.level ?? ECourseLevel.BEGINNER,
      status: course.status ?? ECourseStatus.PENDING,
      info: {
        requirement: course.info?.requirement ?? [],
        benefits: course.info?.benefits ?? [],
        qa: course.info?.qa ?? [],
      },
    },
  });

  async function onSubmit(values: FormValues) {
    setIsSubmitting(true);
    try {
      const res = await updateCourse({
        slug: course.slug,
        updateData: values,
      });

      if (!res.success) {
        toast.add({
          title: "Cập nhật thất bại",
          description: res.message,
          type: "error",
        });
        return;
      }

      toast.add({
        title: "Cập nhật khóa học thành công",
        description: `Đã lưu thay đổi cho "${res.data.title}".`,
        type: "success",
      });

      if (res.data.slug !== course.slug) {
        router.replace(`/manage/courses/update?slug=${res.data.slug}`);
      } else {
        router.refresh();
      }
    } catch (error) {
      toast.add({
        title: "Cập nhật thất bại",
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
      className="mt-10 flex flex-col gap-8 pb-16"
    >
      <FieldGroup className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <FormInput
          name="title"
          label="Tên khóa học"
          placeholder="Tên khóa học"
          required
        />
        <FormInput
          name="slug"
          label="Đường dẫn khóa học"
          placeholder="khoa-hoc-lap-trinh"
          required
        />
        <FormCurrency name="sale_price" label="Giá khuyến mãi" required />
        <FormCurrency name="price" label="Giá gốc" required />
        <FormSelect
          name="level"
          label="Trình độ"
          options={levelOptions}
          required
        />
        <FormSelect
          name="status"
          label="Trạng thái"
          options={statusOptions}
          required
        />
      </FieldGroup>

      <FieldGroup className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <FormInput
          name="intro_url"
          label="Youtube URL"
          placeholder="https://youtube.com/abcxyz"
        />
        <FormNumber
          name="views"
          label="Số lượt xem"
          placeholder="0"
          min={0}
        />
      </FieldGroup>

      <FieldGroup className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <FormTextarea
          name="description"
          label="Mô tả khóa học"
          placeholder="Nhập mô tả chi tiết về khóa học..."
          rows={7}
          textareaClassName="min-h-48"
        />
        <FormImageUpload
          name="image"
          label="Ảnh đại diện khóa học"
          allowUrlInput={false}
        />
      </FieldGroup>

      <FieldGroup className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <FormArray
          name="info.requirement"
          label="Yêu cầu khóa học"
          placeholder="Yêu cầu"
          addLabel="Thêm yêu cầu"
        />
        <FormArray
          name="info.benefits"
          label="Lợi ích khóa học"
          placeholder="Lợi ích"
          addLabel="Thêm lợi ích"
        />
      </FieldGroup>

      <FieldGroup>
        <FormQAArray
          name="info.qa"
          label="Câu hỏi thường gặp (Q&A)"
          addLabel="Thêm Q&A"
        />
      </FieldGroup>

      <div>
        <Button type="submit" className="w-36" disabled={isSubmitting}>
          {isSubmitting ? "Đang cập nhật..." : "Cập nhật khóa học"}
        </Button>
      </div>
    </FormWrapper>
  );
}
