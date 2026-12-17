import { getCourseBySlug } from "@/lib/actions/course.action";

const page = async ({
  searchParams,
}: {
  searchParams: Promise<{ slug: string }>;
}) => {
  const { slug } = await searchParams;
  const findCourse = await getCourseBySlug({ slug });
  return <div>page</div>;
};

export default page;
