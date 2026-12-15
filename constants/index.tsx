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

export const COURSE_STATUS_OPTIONS: { label: string; value: ECourseStatus }[] =
  [
    { label: "Đã duyệt", value: ECourseStatus.APPROVED },
    { label: "Chờ duyệt", value: ECourseStatus.PENDING },
    { label: "Bị từ chối", value: ECourseStatus.REJECTED },
  ];

export const COURSE_LEVEL_OPTIONS: { label: string; value: ECourseLevel }[] = [
  { label: "Cơ bản", value: ECourseLevel.BEGINNER },
  { label: "Trung bình", value: ECourseLevel.INTERMEDIATE },
  { label: "Nâng cao", value: ECourseLevel.ADVANCED },
];

export const COURSE_LEVEL_TITLE: Record<ECourseLevel, string> = {
  [ECourseLevel.BEGINNER]: "Cơ bản",
  [ECourseLevel.INTERMEDIATE]: "Trung bình",
  [ECourseLevel.ADVANCED]: "Nâng cao",
};
