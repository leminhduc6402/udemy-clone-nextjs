import { CourseGrid } from "@/components/common";
import CourseItem from "@/components/course/CourseItem";
import Heading from "@/components/typography/Heading";
import { getUserCourses } from "@/lib/actions/user.action";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

const page = async () => {
  const { userId } = await auth();
  if (!userId) {
    redirect("/sign-in");
  }
  const courses = await getUserCourses({ userId });

  return (
    <>
      <Heading>Khu vực học tập</Heading>
      <CourseGrid>
        {courses?.data?.map((item) => {
          return (
            <CourseItem
              course={item}
              key={item._id}
              isOwned
              cta="Tiếp tục học"
            />
          );
        })}
      </CourseGrid>
    </>
  );
};

export default page;
