"use client";

import { COMMON_CLASSNAME, COURSE_STATUS_OPTIONS } from "@/constants";
import { TCourseItem } from "@/types";
import { cn } from "cn";
import Image from "next/image";
import Link from "next/link";
import {
  AddIcon,
  BookOpenIcon,
  DeleteIcon,
  EditIcon,
  EyeIcon,
  LeftArrowIcon,
  RightArrowIcon,
} from "../icons";
import Heading from "../typography/Heading";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../ui/empty";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import Swal from "sweetalert2";
import { updateCourse } from "@/lib/actions/course.action";
import { ECourseStatus } from "@/types/enum";
import { toast } from "../ui/toast";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

const CourseManage = ({ courses }: { courses: TCourseItem[] }) => {
  const handleDelete = (slug: string) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const res = await updateCourse({
          slug,
          updateData: {
            status: ECourseStatus.PENDING,
            _destroy: true,
          },
          path: "/manage/courses",
        });

        if (!res.success) {
          toast.add({
            title: "Thất bại!",
            description: res.message,
            type: "error",
          });
          return;
        }
        toast.add({
          title: "Thành công!",
          description: `Khóa học ${slug} đã được xóa.`,
          type: "success",
        });
      }
    });
  };

  return (
    <>
      <Link
        href="/manage/courses/new"
        className="bg-primary text-primary-foreground fixed right-5 bottom-5 flex size-10 items-center justify-center rounded-full"
      >
        <AddIcon className="size-6" />
      </Link>
      <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
        <Heading>Quản lý khóa học</Heading>
        <div className="w-full lg:w-75">
          <Input placeholder="Tìm kiếm khóa học..." />
        </div>
      </div>
      {courses.length <= 0 ? (
        <Empty className="border py-12">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <BookOpenIcon />
            </EmptyMedia>
            <EmptyTitle>Chưa có khóa học nào</EmptyTitle>
            <EmptyDescription>
              Hiện chưa có khóa học nào trong danh sách. Hãy tạo khóa học mới để
              bắt đầu.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Thông tin</TableHead>
                <TableHead>Giá</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead>Hành động</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {courses.map((course) => {
                const courseStatusItem = COURSE_STATUS_OPTIONS.find(
                  (item) => item.value === course.status
                );

                return (
                  <TableRow key={course._id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        {course.image ? (
                          <Image
                            alt={course.title}
                            src={course.image}
                            width={80}
                            height={80}
                            className="size-20 shrink-0 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="bg-muted text-muted-foreground flex size-20 shrink-0 items-center justify-center rounded-lg">
                            <BookOpenIcon className="size-6" />
                          </div>
                        )}
                        <div className="flex flex-col gap-1">
                          <h3 className="text-base font-bold">
                            {course.title}
                          </h3>
                          <h4 className="text-sm">
                            Ngày tạo:{" "}
                            <span className="text-muted-foreground font-semibold">
                              {course.created_at
                                ? new Date(
                                    course.created_at
                                  ).toLocaleDateString("vi-VN")
                                : "—"}
                            </span>
                          </h4>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-base font-bold">
                        {course.price.toLocaleString("vi-VN")}đ
                      </span>
                    </TableCell>
                    <TableCell>
                      <span
                        className={cn(
                          COMMON_CLASSNAME.status,
                          courseStatusItem?.className
                        )}
                      >
                        {courseStatusItem?.label}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Link
                          href={`/courses/${course.slug}`}
                          target="_blank"
                          className={COMMON_CLASSNAME.action}
                        >
                          <EyeIcon />
                        </Link>
                        <Link
                          href={`/manage/courses/update?slug=${course.slug}`}
                          className={COMMON_CLASSNAME.action}
                        >
                          <EditIcon />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(course.slug)}
                          className={COMMON_CLASSNAME.action}
                        >
                          <DeleteIcon />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
          <div className="mt-5 flex justify-end gap-3">
            <Button className="">
              <LeftArrowIcon />
            </Button>
            <Button className="">
              <RightArrowIcon />
            </Button>
          </div>
        </>
      )}
    </>
  );
};

export default CourseManage;
