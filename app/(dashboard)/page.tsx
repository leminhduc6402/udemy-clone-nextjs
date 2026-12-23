import { CourseGrid } from "@/components/common";
import CourseItem from "@/components/course/CourseItem";
import Heading from "@/components/typography/Heading";
import { getAllCourse } from "@/lib/actions/course.action";
import { getUserInfo } from "@/lib/actions/user.action";
import { auth } from "@clerk/nextjs/server";

const Home = async () => {
  const [{ userId }, courses] = await Promise.all([auth(), getAllCourse()]);
  const userInfo = userId ? await getUserInfo({ userId }) : null;
  const ownedCourseIds = new Set(userInfo?.data?.courses ?? []);

  return (
    <div>
      <Heading>Khám phá</Heading>
      <CourseGrid>
        {courses?.data?.map((item) => {
          return (
            <CourseItem
              course={item}
              key={item._id}
              isOwned={ownedCourseIds.has(item._id)}
            />
          );
        })}
      </CourseGrid>
    </div>
  );
};

export default Home;
