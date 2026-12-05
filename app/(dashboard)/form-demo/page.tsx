"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Suspense, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import {
  FormArray,
  FormCheckbox,
  FormCurrency,
  FormImageUpload,
  FormInput,
  FormNumber,
  FormQAArray,
  FormSelect,
  FormSwitch,
  FormTextarea,
  FormWrapper,
} from "@/components/common/form";
import Heading from "@/components/typography/Heading";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FieldGroup, FieldLegend, FieldSet } from "@/components/ui/field";
import { toast } from "@/components/ui/toast";
import { ECourseLevel, ECourseStatus } from "@/types/enum";

const demoSchema = z.object({
  title: z.string().min(5, "Tên khóa học tối thiểu 5 ký tự"),
  email: z.string().email("Email không hợp lệ"),
  password: z.string().min(6, "Mật khẩu tối thiểu 6 ký tự"),
  duration: z.number({ invalid_type_error: "Vui lòng nhập số phút" }).min(1),
  order: z.number().min(0).optional(),
  price: z.number({ invalid_type_error: "Vui lòng nhập giá gốc" }).min(0),
  sale_price: z.number().min(0).optional(),
  level: z.nativeEnum(ECourseLevel),
  status: z.nativeEnum(ECourseStatus),
  shortDesc: z.string().min(10, "Mô tả ngắn tối thiểu 10 ký tự"),
  content: z.string().max(300, "Tối đa 300 ký tự").optional(),
  isPublished: z.boolean(),
  agreeTerms: z.boolean().refine((val) => val === true, {
    message: "Bạn cần đồng ý điều khoản",
  }),
  requirements: z.array(z.string()),
  qa: z.array(
    z.object({
      question: z.string(),
      answer: z.string(),
    })
  ),
  thumbnail: z.string().optional(),
});

type DemoFormValues = z.infer<typeof demoSchema>;

const levelOptions = [
  { label: "Cơ bản (Beginner)", value: ECourseLevel.BEGINNER },
  { label: "Trung bình (Intermediate)", value: ECourseLevel.INTERMEDIATE },
  { label: "Nâng cao (Advanced)", value: ECourseLevel.ADVANCED },
];

const statusOptions = [
  { label: "Chờ duyệt (Pending)", value: ECourseStatus.PENDING },
  { label: "Đã duyệt (Approved)", value: ECourseStatus.APPROVED },
  { label: "Từ chối (Rejected)", value: ECourseStatus.REJECTED },
];

export default function FormDemoPage() {
  const [submittedData, setSubmittedData] = useState<DemoFormValues | null>(
    null
  );

  const form = useForm<DemoFormValues>({
    resolver: zodResolver(demoSchema),
    defaultValues: {
      title: "",
      email: "",
      password: "",
      duration: 60,
      order: 1,
      price: 1200000,
      sale_price: 599000,
      level: ECourseLevel.BEGINNER,
      status: ECourseStatus.PENDING,
      shortDesc: "",
      content: "",
      isPublished: true,
      agreeTerms: false,
      requirements: ["Có kiến thức HTML/CSS cơ bản"],
      qa: [
        {
          question: "Khóa học có hỗ trợ hỏi đáp không?",
          answer: "Có, học viên được hỗ trợ trực tiếp trong nhóm.",
        },
      ],
      thumbnail: "",
    },
  });

  function onSubmit(values: DemoFormValues) {
    setSubmittedData(values);
    toast.add({
      title: "Submit thành công",
      description: "Kiểm tra dữ liệu JSON ở phía dưới.",
      type: "success",
    });
  }

  return (
    <Suspense fallback={<div>Loading... </div>}>
      <div className="mx-auto max-w-4xl space-y-8 pb-16">
        <div>
          <Heading>Common Form Components Showcase</Heading>
          <p className="text-muted-foreground mt-2 text-sm">
            Trang tổng hợp toàn bộ common form components trong{" "}
            <code>components/common/form/</code> để bạn tham khảo và copy khi
            cần.
          </p>
        </div>

        <FormWrapper form={form} onSubmit={onSubmit} className="space-y-8">
          {/* 1. Text Inputs */}
          <Card>
            <CardHeader>
              <CardTitle>1. FormInput (Text / Email / Password)</CardTitle>
              <CardDescription>
                Dùng cho chuỗi văn bản, email, mật khẩu, URL...
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <FormInput
                  name="title"
                  label="Tên khóa học"
                  placeholder="Next.js 16 Master"
                  required
                />
                <FormInput
                  name="email"
                  type="email"
                  label="Email giảng viên"
                  placeholder="teacher@educamy.vn"
                  required
                />
                <FormInput
                  name="password"
                  type="password"
                  label="Mật khẩu xác nhận"
                  placeholder="••••••"
                  required
                />
              </FieldGroup>
            </CardContent>
          </Card>

          {/* 2. Number & Currency Inputs */}
          <Card>
            <CardHeader>
              <CardTitle>2. FormNumber &amp; FormCurrency</CardTitle>
              <CardDescription>
                Cả hai đều tự động parse giá trị về kiểu <code>number</code>{" "}
                trong React Hook Form.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <FormNumber
                  name="duration"
                  label="Thời lượng (phút)"
                  placeholder="60"
                  min={1}
                  required
                />
                <FormNumber
                  name="order"
                  label="Thứ tự hiển thị"
                  placeholder="1"
                  min={0}
                />
                <FormCurrency
                  name="price"
                  label="Giá gốc"
                  currency="VNĐ"
                  required
                />
                <FormCurrency
                  name="sale_price"
                  label="Giá khuyến mãi"
                  currency="VNĐ"
                  description="Tự động format dấu phẩy khi nhập"
                />
              </FieldGroup>
            </CardContent>
          </Card>

          {/* 3. Select & Textarea */}
          <Card>
            <CardHeader>
              <CardTitle>3. FormSelect &amp; FormTextarea</CardTitle>
              <CardDescription>
                Select dùng với enum và Textarea hỗ trợ đếm ký tự.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FieldGroup className="grid grid-cols-1 gap-6 md:grid-cols-2">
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

              <FieldGroup>
                <FormTextarea
                  name="shortDesc"
                  label="Mô tả ngắn (Textarea thường)"
                  placeholder="Nhập mô tả khóa học..."
                  rows={3}
                  required
                />
                <FormTextarea
                  name="content"
                  label="Nội dung chi tiết (Có đếm ký tự)"
                  placeholder="Tối đa 300 ký tự..."
                  rows={4}
                  maxLength={300}
                  showCount
                />
              </FieldGroup>
            </CardContent>
          </Card>

          {/* 4. Switch & Checkbox */}
          <Card>
            <CardHeader>
              <CardTitle>4. FormSwitch &amp; FormCheckbox</CardTitle>
              <CardDescription>
                Dùng cho các trường boolean (bật/tắt hoặc xác nhận).
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FieldSet>
                <FieldLegend variant="label">Cấu hình xuất bản</FieldLegend>
                <FieldGroup>
                  <FormSwitch
                    name="isPublished"
                    label="Công khai khóa học"
                    description="Cho phép học viên tìm thấy khóa học trên trang chủ."
                  />
                  <FormCheckbox
                    name="agreeTerms"
                    label="Tôi đồng ý với điều khoản của Educamy"
                    description="Bắt buộc xác nhận trước khi gửi."
                    required
                  />
                </FieldGroup>
              </FieldSet>
            </CardContent>
          </Card>

          {/* 5. Dynamic Arrays & Image Upload */}
          <Card>
            <CardHeader>
              <CardTitle>
                5. FormArray, FormQAArray &amp; FormImageUpload
              </CardTitle>
              <CardDescription>
                Dành cho danh sách động (<code>requirements</code>,{" "}
                <code>qa</code>) và upload ảnh đại diện.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                <FormArray
                  name="requirements"
                  label="Yêu cầu khóa học (FormArray)"
                  placeholder="Yêu cầu"
                  addLabel="Thêm yêu cầu"
                />
                <FormQAArray
                  name="qa"
                  label="Câu hỏi thường gặp (FormQAArray)"
                  addLabel="Thêm Q&A"
                />
                <FormImageUpload
                  name="thumbnail"
                  label="Ảnh thumbnail khóa học (FormImageUpload)"
                  description="Chọn ảnh từ máy để xem preview hoặc dán URL trực tiếp."
                />
              </FieldGroup>
            </CardContent>
          </Card>

          <div className="flex items-center gap-3">
            <Button type="submit">Submit thử nghiệm</Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                form.reset();
                setSubmittedData(null);
              }}
            >
              Reset Form
            </Button>
          </div>
        </FormWrapper>

        {submittedData && (
          <Card>
            <CardHeader>
              <CardTitle>Kết quả Submit (JSON)</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="bg-muted overflow-x-auto rounded-lg p-4 text-xs">
                {JSON.stringify(submittedData, null, 2)}
              </pre>
            </CardContent>
          </Card>
        )}
      </div>
    </Suspense>
  );
}
