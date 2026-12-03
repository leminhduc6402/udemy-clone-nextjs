"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";

const formSchema = z.object({
  title: z
    .string()
    .min(10, "Tên khóa học phải có ít nhất 10 ký tự")
    .max(100, "Tên khóa học tối đa 100 ký tự"),
  slug: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function CourseAddNew() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      slug: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsSubmitting(true);
    try {
      // TODO: Gọi server action tạo khóa học ở đây (ví dụ: createCourse(values))
      console.log("Course values:", values);

      toast.add({
        title: "Tạo khóa học thành công",
        description: `Khóa học "${values.title}" đã được tạo.`,
        type: "success",
      });
      form.reset();
    } catch (error) {
      toast.add({
        title: "Tạo khóa học thất bại",
        description:
          error instanceof Error ? error.message : "Đã có lỗi xảy ra.",
        type: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="mt-10 flex flex-col gap-6"
      autoComplete="off"
    >
      <FieldGroup className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <Controller
          name="title"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="course-title">Tên khóa học *</FieldLabel>
              <Input
                {...field}
                id="course-title"
                placeholder="Tên khóa học"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="slug"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="course-slug">Đường dẫn khóa học</FieldLabel>
              <Input
                {...field}
                id="course-slug"
                placeholder="khoa-hoc-lap-trinh"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>

      <div>
        <Button type="submit" className="w-30" disabled={isSubmitting}>
          {isSubmitting ? "Đang tạo..." : "Tạo khóa học"}
        </Button>
      </div>
    </form>
  );
}
