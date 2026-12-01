import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Suspense } from "react";

async function AuthGuard({ children }: { children: React.ReactNode }) {
  const { userId } = await auth();
  if (!userId) return redirect("/sign-in");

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
