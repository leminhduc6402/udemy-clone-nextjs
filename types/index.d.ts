import type {
  ECourseLevel,
  ECourseStatus,
  EUserRole,
  EUserStatus,
} from "./enum";

export type TActiveLinkProps = {
  url: string;
  children?: React.ReactNode;
};

export type TMenuItem = {
  url: string;
  title: string;
  icon?: React.ReactNode;
};
export type TUser = {
  _id: string;
  clerkId: string;
  name?: string;
  username: string;
  email: string;
  avatar?: string;
  courses: string[];
  status: EUserStatus;
  role: EUserRole;
  created_at: string;
  createdAt: string;
  updatedAt: string;
};
export type TCreateUser = {
  clerkId: string;
  username: string;
  email: string;
  name?: string;
  avatar?: string;
};

export type TActionResult<T = unknown> =
  { success: true; data: T } | { success: false; message: string };

export type TCourseItem = {
  _id: string;
  title: string;
  description?: string;
  image: string;
  intro_url: string;
  price: number;
  sale_price: number;
  slug: string;
  status: ECourseStatus;
  author: string;
  level: ECourseLevel;
  views: number;
  rating: number[];
  info: {
    requirements: string[];
    benefits: string[];
    qa: {
      question: string;
      answer: string;
    }[];
  };
  lectures: TLectureItem[];
  _destroy: boolean;
  created_at: string;
};

export type TCreateCourse = {
  title: string;
  slug: string;
};

export type TUpdateCourse = {
  slug: string;
  updateData: Partial<TCourseItem>;
  path?: string;
};

export type TLectureItem = {
  _id: string;
  course: string;
  title: string;
  order: number;
  _destroy: boolean;
  created_at: string;
  lessons: TLessonItem[];
};

export type TCreateLecture = {
  course: string;
  title?: string;
  order?: number;
  path?: string;
};

export type TUpdateLecture = {
  lectureId: string;
  updateData: {
    title?: string;
    order?: number;
    _destroy?: boolean;
    path?: string;
  };
};

export type TCreateLesson = {
  lecture: string;
  course: string;
  title?: string;
  order?: number;
  path?: string;
  slug?: string;
};

export type TLessonItem = {
  _id: string;
  lecture: string;
  course: string;
  title?: string;
  order?: number;
  duration?: number;
  video_url?: string;
  content?: string;
  path?: string;
  slug?: string;
  _destroy: boolean;
  created_at: string;
};

export type TUpdateLesson = {
  lessonId: string;
  updateData: {
    title?: string;
    slug?: string;
    order?: number;
    duration?: number;
    video_url?: string;
    content?: string;
    _destroy?: boolean;
  };
  path?: string;
};

export type THistoryItem = {
  _id: string;
  user: string;
  course: string;
  lesson: string;
  createdAt: string;
  _destroy: boolean;
};

export type TCreateHistory = {
  course: string;
  lesson: string;
  checked: boolean | string;
  path?: string;
};
