import { CourseGrid, ModeToggle } from "@/components/common";
import { CourseItem } from "@/components/course";
import Heading from "@/components/typography/Heading";

const page = () => {
  return (
    <>
      <Heading>Khu vực học tập</Heading>
      <ModeToggle />
      <CourseGrid>
        <CourseItem />
        <CourseItem />
        <CourseItem />
        <CourseItem />
        <CourseItem />
      </CourseGrid>
    </>
  );
};

export default page;
