import type { ECourseLevel, ECourseStatus } from "./enum";

export type TActiveLinkProps = {
  url: string;
  children?: React.ReactNode;
};

export type TMenuItem = {
  url: string;
  title: string;
  icon?: React.ReactNode;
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
  lectures: string[];
  _destroy: boolean;
  created_at: string;
};

export type TCreateCourse = {
  title: string;
  slug: string;
};

export type TUpdateCourse = {
  slug: string;
  updateData: Partial<{
    title: string;
    slug: string;
    description: string;
    price: number;
    sale_price: number;
    status: ECourseStatus;
    level: ECourseLevel;
    info: {
      requirements: string[];
      benefits: string[];
      qa: {
        question: string;
        answer: string;
      }[];
    };
  }>;
};
