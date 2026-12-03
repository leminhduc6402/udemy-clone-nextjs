import { CourseGrid } from "@/components/common";
import { CourseItem } from "@/components/course";
import { TestButton } from "@/components/test";
import Heading from "@/components/typography/Heading";

const Home = async () => {
  return (
    <div>
      <Heading>Khám phá</Heading>
      <TestButton />
      <CourseGrid>
        <CourseItem />
        <CourseItem />
        <CourseItem />
        <CourseItem />
        <CourseItem />
      </CourseGrid>
    </div>
  );
};

export default Home;
