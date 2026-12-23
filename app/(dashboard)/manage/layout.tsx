import { getUserInfo } from "@/lib/actions/user.action";
import { EUserRole } from "@/types/enum";
import { auth } from "@clerk/nextjs/server";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";

async function AuthGuard({ children }: { children: React.ReactNode }) {
  const { userId } = await auth();
  if (!userId) return redirect("/sign-in");
  const user = await getUserInfo({ userId });
  if (user?.data?.role !== EUserRole.ADMIN) return notFound();
  return <>{children}</>;
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<div>Đang kiểm tra quyền truy cập...</div>}>
      <AuthGuard>{children}</AuthGuard>
    </Suspense>
  );
}
