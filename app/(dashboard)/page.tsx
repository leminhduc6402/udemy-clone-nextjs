import { CourseGrid } from "@/components/common";
import { CourseItem } from "@/components/course";
import { TestButton } from "@/components/test";
import Heading from "@/components/typography/Heading";
import { Button } from "@/components/ui/button";
import createUser from "@/lib/actions/user.action";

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
