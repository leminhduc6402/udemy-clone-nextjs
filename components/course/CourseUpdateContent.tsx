"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { COMMON_CLASSNAME } from "@/constants";
import { createLecture, updateLecture } from "@/lib/actions/lecture.action";
import type { TCourseItem, TLectureItem } from "@/types";
import { Check, X } from "lucide-react";
import { useState } from "react";
import Swal from "sweetalert2";
import { DeleteIcon, EditIcon } from "../icons";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { toast } from "../ui/toast";
import { createLesson } from "@/lib/actions/lesson.action";

const CourseUpdateContent = ({ course }: { course: TCourseItem }) => {
  const lectures = course.lectures;
  const [lectureEdit, setLectureEdit] = useState("");
  const [lectureIdEdit, setLectureIdEdit] = useState("");

  const handleAddNewLecture = async () => {
    try {
      const res = await createLecture({
        title: "Chương mới",
        course: course._id,
        order: lectures.length + 1,
        path: `/manage/courses/update-content?slug=${course.slug}`,
      });
      if (res?.success) {
        toast.add({
          title: "Thêm chương mới thành công",
          type: "success",
        });
      }
    } catch (error) {
      toast.add({
        title: "Thêm chương mới thất bại",
        type: "error",
        description:
          error instanceof Error ? error.message : "Thêm chương mới thất bại",
      });
    }
  };

  const handleDeleteLecture = async (lectureId: string) => {
    try {
      const result = await Swal.fire({
        title: "Bạn có chắc chắn muốn xóa chương này?",
        text: "Hành động này không thể hoàn tác!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Xóa",
        cancelButtonText: "Hủy",
      });

      if (!result.isConfirmed) return;

      const res = await updateLecture({
        lectureId,
        updateData: {
          _destroy: true,
          path: `/manage/courses/update-content?slug=${course.slug}`,
        },
      });
      if (res?.success) {
        toast.add({
          title: "Xóa chương thành công",
          type: "success",
        });
      }
    } catch (error) {
      toast.add({
        title: "Xóa chương thất bại",
        type: "error",
        description:
          error instanceof Error ? error.message : "Xóa chương thất bại",
      });
    }
  };

  const handleUpdateLecture = async (lectureId: string) => {
    const trimmedTitle = lectureEdit.trim();
    if (!trimmedTitle) {
      toast.add({
        title: "Tiêu đề chương không được để trống",
        type: "error",
      });
      return;
    }

    try {
      const res = await updateLecture({
        lectureId,
        updateData: {
          title: trimmedTitle,
          path: `/manage/courses/update-content?slug=${course.slug}`,
        },
      });
      if (res?.success) {
        toast.add({
          title: "Cập nhật chương thành công",
          type: "success",
        });
        setLectureIdEdit("");
        setLectureEdit("");
      }
    } catch (error) {
      toast.add({
        title: "Cập nhật chương thất bại",
        type: "error",
        description:
          error instanceof Error ? error.message : "Cập nhật chương thất bại",
      });
    }
  };

  const handleAddNewLesson = async (lectureId: string, courseId: string) => {
    try {
      const res = await createLesson({
        path: `/manage/courses/update-content?slug=${course.slug}`,
        course: courseId,
        lecture: lectureId,
        title: "Tiêu đề bài học mới",
        slug: `tieu-de-bai-hoc-${new Date().getTime().toString().slice(-3)}`,
      });

      if (!res?.success) {
        toast.add({
          title: "Thêm bài học thất bại",
          type: "error",
        });
        return;
      }

      toast.add({
        title: "Thêm bài học thành công",
        type: "success",
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div className="flex flex-col gap-4">
        {lectures.map((lecture: TLectureItem) => {
          const isEditing = lecture._id === lectureIdEdit;
          return (
            <div key={lecture._id}>
              <Accordion>
                <AccordionItem>
                  <AccordionTrigger>
                    <div className="flex w-full items-center justify-between gap-4 pr-5">
                      {isEditing ? (
                        <>
                          <div
                            className="w-full"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Input
                              placeholder="Nhập tiêu đề chương..."
                              value={lectureEdit}
                              autoFocus
                              onChange={(e) => setLectureEdit(e.target.value)}
                              onKeyDown={(e) => {
                                e.stopPropagation();
                                if (e.key === "Enter") {
                                  e.preventDefault();
                                  handleUpdateLecture(lecture._id);
                                }
                                if (e.key === "Escape") {
                                  setLectureIdEdit("");
                                  setLectureEdit("");
                                }
                              }}
                            />
                          </div>
                          <div className="flex gap-2">
                            <span
                              className={COMMON_CLASSNAME.action}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleUpdateLecture(lecture._id);
                              }}
                            >
                              <Check className="size-4 text-green-500" />
                            </span>
                            <span
                              className={COMMON_CLASSNAME.action}
                              onClick={(e) => {
                                e.stopPropagation();
                                setLectureIdEdit("");
                                setLectureEdit("");
                              }}
                            >
                              <X className="size-4 text-red-500" />
                            </span>
                          </div>
                        </>
                      ) : (
                        <>
                          <div>{lecture.title}</div>
                          <div className="flex gap-2">
                            <span
                              className={COMMON_CLASSNAME.action}
                              onClick={(e) => {
                                e.stopPropagation();
                                setLectureIdEdit(lecture._id);
                                setLectureEdit(lecture.title);
                              }}
                            >
                              <EditIcon className="text-blue-500" />
                            </span>
                            <span
                              className={COMMON_CLASSNAME.action}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteLecture(lecture._id);
                              }}
                            >
                              <DeleteIcon className="text-red-500" />
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  </AccordionTrigger>
                  <AccordionContent key={lecture._id}>
                    {lecture.lessons?.map((lesson) => (
                      <div key={lesson._id}>{lesson.title}</div>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <Button
                className="mt-2 ml-auto block w-fit"
                onClick={() => handleAddNewLesson(lecture._id, course._id)}
              >
                Thêm bài học
              </Button>
            </div>
          );
        })}
      </div>
      <Button className="mt-5" onClick={handleAddNewLecture}>
        Thêm chương mới
      </Button>
    </div>
  );
};

export default CourseUpdateContent;
