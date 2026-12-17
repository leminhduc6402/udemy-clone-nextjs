import { CourseGrid } from "@/components/common";
import CourseItem from "@/components/course/CourseItem";
import Heading from "@/components/typography/Heading";
import { getAllCourse } from "@/lib/actions/course.action";

const Home = async () => {
  const courses = await getAllCourse();

  return (
    <div>
      <Heading>Khám phá</Heading>
      <CourseGrid>
        {courses?.data?.map((item) => {
          return <CourseItem course={item} key={item._id} />;
        })}
      </CourseGrid>
    </div>
  );
};

export default Home;
