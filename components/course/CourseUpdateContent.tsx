"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { COMMON_CLASSNAME } from "@/constants";
import { createLecture, updateLecture } from "@/lib/actions/lecture.action";
import { createLesson, updateLesson } from "@/lib/actions/lesson.action";
import type { TCourseItem, TLectureItem } from "@/types";
import { Check, Pencil, Play, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import Swal from "sweetalert2";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { toast } from "../ui/toast";
import slugify from "slugify";
import LessonItemUpdate from "../lesson/LessonItemUpdate";

const CourseUpdateContent = ({ course }: { course: TCourseItem }) => {
  const lectures = course.lectures;
  const [lectureEdit, setLectureEdit] = useState("");
  const [lectureIdEdit, setLectureIdEdit] = useState("");
  const [lessonEdit, setLessonEdit] = useState("");
  const [lessonIdEdit, setLessonIdEdit] = useState("");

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

  const handleAddNewLesson = async (
    lectureId: string,
    courseId: string,
    order: number
  ) => {
    try {
      const res = await createLesson({
        path: `/manage/courses/update-content?slug=${course.slug}`,
        course: courseId,
        lecture: lectureId,
        title: "Tiêu đề bài học mới",
        order,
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
      toast.add({
        title: "Thêm bài học thất bại",
        type: "error",
        description:
          error instanceof Error ? error.message : "Thêm bài học thất bại",
      });
    }
  };

  const handleUpdateLesson = async (lessonId: string) => {
    const trimmedTitle = lessonEdit.trim();
    if (!trimmedTitle) {
      toast.add({
        title: "Tiêu đề bài học không được để trống",
        type: "error",
      });
      return;
    }

    try {
      const res = await updateLesson({
        lessonId,
        updateData: {
          title: trimmedTitle,
          slug: slugify(trimmedTitle, {
            lower: true,
            locale: "vi",
            remove: /[*+~.()'"!:@]/g,
            strict: true,
          }),
        },
        path: `/manage/courses/update-content?slug=${course.slug}`,
      });
      if (res?.success) {
        toast.add({
          title: "Cập nhật bài học thành công",
          type: "success",
        });
        setLessonIdEdit("");
        setLessonEdit("");
      }
    } catch (error) {
      toast.add({
        title: "Cập nhật bài học thất bại",
        type: "error",
        description:
          error instanceof Error ? error.message : "Cập nhật bài học thất bại",
      });
    }
  };

  const handleDeleteLesson = async (lessonId: string) => {
    try {
      const result = await Swal.fire({
        title: "Bạn có chắc chắn muốn xóa bài học này?",
        text: "Hành động này không thể hoàn tác!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Xóa",
        cancelButtonText: "Hủy",
      });

      if (!result.isConfirmed) return;

      const res = await updateLesson({
        lessonId,
        updateData: {
          _destroy: true,
        },
        path: `/manage/courses/update-content?slug=${course.slug}`,
      });
      if (res?.success) {
        toast.add({
          title: "Xóa bài học thành công",
          type: "success",
        });
      }
    } catch (error) {
      toast.add({
        title: "Xóa bài học thất bại",
        type: "error",
        description:
          error instanceof Error ? error.message : "Xóa bài học thất bại",
      });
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
                          <div className="flex items-center gap-2.5">
                            <span>{lecture.title}</span>
                            <span className="bg-muted text-muted-foreground rounded-full px-2.5 py-0.5 text-xs font-medium">
                              {lecture.lessons?.length || 0} bài học
                            </span>
                          </div>
                          <div className="flex gap-2">
                            <span
                              className={COMMON_CLASSNAME.action}
                              onClick={(e) => {
                                e.stopPropagation();
                                setLectureIdEdit(lecture._id);
                                setLectureEdit(lecture.title);
                              }}
                            >
                              <Pencil className="text-blue-500" />
                            </span>
                            <span
                              className={COMMON_CLASSNAME.action}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteLecture(lecture._id);
                              }}
                            >
                              <Trash2 className="text-red-500" />
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="flex flex-col gap-2.5">
                      {lecture.lessons && lecture.lessons.length > 0 ? (
                        lecture.lessons.map((lesson, lessonIndex) => {
                          const isEditingLesson = lesson._id === lessonIdEdit;
                          return (
                            <Accordion key={lesson._id}>
                              <AccordionItem className="bg-muted/40 border-border/80 rounded-lg border px-3.5 shadow-none">
                                <AccordionTrigger className="py-3 text-sm font-medium">
                                  <div className="flex w-full items-center justify-between gap-4 pr-4">
                                    {isEditingLesson ? (
                                      <>
                                        <div
                                          className="w-full"
                                          onClick={(e) => e.stopPropagation()}
                                        >
                                          <Input
                                            placeholder="Nhập tiêu đề bài học..."
                                            value={lessonEdit}
                                            autoFocus
                                            onChange={(e) =>
                                              setLessonEdit(e.target.value)
                                            }
                                            onKeyDown={(e) => {
                                              e.stopPropagation();
                                              if (e.key === "Enter") {
                                                e.preventDefault();
                                                handleUpdateLesson(lesson._id);
                                              }
                                              if (e.key === "Escape") {
                                                setLessonIdEdit("");
                                                setLessonEdit("");
                                              }
                                            }}
                                          />
                                        </div>
                                        <div className="flex gap-2">
                                          <span
                                            className={COMMON_CLASSNAME.action}
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              handleUpdateLesson(lesson._id);
                                            }}
                                          >
                                            <Check className="size-4 text-green-500" />
                                          </span>
                                          <span
                                            className={COMMON_CLASSNAME.action}
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              setLessonIdEdit("");
                                              setLessonEdit("");
                                            }}
                                          >
                                            <X className="size-4 text-red-500" />
                                          </span>
                                        </div>
                                      </>
                                    ) : (
                                      <>
                                        <div className="flex items-center gap-2.5">
                                          <Play className="text-primary size-4 shrink-0" />
                                          <span className="text-muted-foreground text-xs font-semibold">
                                            {lessonIndex + 1}.
                                          </span>
                                          <span className="text-foreground">
                                            {lesson.title}
                                          </span>
                                        </div>
                                        <div className="flex gap-2">
                                          <span
                                            className={COMMON_CLASSNAME.action}
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              setLessonIdEdit(lesson._id);
                                              setLessonEdit(lesson.title || "");
                                            }}
                                          >
                                            <Pencil className="text-blue-500" />
                                          </span>
                                          <span
                                            className={COMMON_CLASSNAME.action}
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              handleDeleteLesson(lesson._id);
                                            }}
                                          >
                                            <Trash2 className="text-red-500" />
                                          </span>
                                        </div>
                                      </>
                                    )}
                                  </div>
                                </AccordionTrigger>
                                <AccordionContent className="text-sm">
                                  <LessonItemUpdate
                                    lesson={lesson}
                                    courseSlug={course.slug}
                                  />
                                </AccordionContent>
                              </AccordionItem>
                            </Accordion>
                          );
                        })
                      ) : (
                        <p className="text-muted-foreground py-2 text-center text-sm">
                          Chưa có bài học nào trong chương này.
                        </p>
                      )}
                      <Button
                        variant="outline"
                        className="border-border text-muted-foreground hover:border-primary/50 hover:text-primary mt-1 w-full gap-2 border-dashed"
                        onClick={() =>
                          handleAddNewLesson(
                            lecture._id,
                            course._id,
                            (lecture.lessons?.length || 0) + 1
                          )
                        }
                      >
                        <Plus className="size-4" />
                        Thêm bài học
                      </Button>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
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
