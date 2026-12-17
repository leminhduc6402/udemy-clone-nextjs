import {
  BookOpenIcon,
  CommentIcon,
  ExploreIcon,
  OrderIcon,
  PlayIcon,
  UserGroupIcon,
} from "@/components/icons";
import { TMenuItem } from "@/types";
import { ECourseLevel, ECourseStatus } from "@/types/enum";

export const menuItems: TMenuItem[] = [
  {
    url: "/",
    title: "Khám phá",
    icon: <ExploreIcon className="size-5" />,
  },
  {
    url: "/study",
    title: "Khóa học của tôi",
    icon: <PlayIcon className="size-5" />,
  },
  {
    url: "/manage/courses",
    title: "Quản lý khóa học",
    icon: <BookOpenIcon className="size-5" />,
  },
  {
    url: "/manage/users",
    title: "Quản lý người dùng",
    icon: <UserGroupIcon className="size-5" />,
  },
  {
    url: "/manage/orders",
    title: "Quản lý đơn hàng",
    icon: <OrderIcon className="size-5" />,
  },
  {
    url: "/manage/comments",
    title: "Quản lý bình luận",
    icon: <CommentIcon className="size-5" />,
  },
];

export const COURSE_STATUS_OPTIONS: {
  label: string;
  value: ECourseStatus;
  className?: string;
}[] = [
  {
    label: "Đã duyệt",
    value: ECourseStatus.APPROVED,
    className: "text-green-500",
  },
  {
    label: "Chờ duyệt",
    value: ECourseStatus.PENDING,
    className: "text-yellow-500",
  },
  {
    label: "Từ chối",
    value: ECourseStatus.REJECTED,
    className: "text-red-500",
  },
];

export const COURSE_LEVEL_OPTIONS: {
  label: string;
  value: ECourseLevel;
  className?: string;
}[] = [
  {
    label: "Cơ bản",
    value: ECourseLevel.BEGINNER,
    className: "border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400",
  },
  {
    label: "Trung bình",
    value: ECourseLevel.INTERMEDIATE,
    className:
      "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  {
    label: "Nâng cao",
    value: ECourseLevel.ADVANCED,
    className:
      "border-purple-500/30 bg-purple-500/10 text-purple-600 dark:text-purple-400",
  },
];

export const COURSE_LEVEL_TITLE: Record<ECourseLevel, string> = {
  [ECourseLevel.BEGINNER]: "Cơ bản",
  [ECourseLevel.INTERMEDIATE]: "Trung bình",
  [ECourseLevel.ADVANCED]: "Nâng cao",
};

export const COMMON_CLASSNAME = {
  status:
    "bg-current/10 border border-current rounded-md font-medium px-3 py-1 text-xs whitespace-nowrap",
  action:
    "border-border bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground flex size-8 cursor-pointer items-center justify-center rounded-md border p-2 transition-colors [&_svg]:size-4",
  activeLink: {
    base: "my-1 flex items-center gap-2 rounded-md px-4 py-3 font-semibold transition-colors",
    inactive: "hover:text-primary hover:bg-primary/10",
    active: "bg-primary/90 svg-animate text-white",
  },
};
