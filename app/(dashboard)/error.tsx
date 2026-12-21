"use client";

import { Button, buttonVariants } from "@/components/ui/button";
import { AlertTriangle, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center p-4">
      <div className="border-border bg-card flex w-full max-w-md flex-col items-center rounded-xl border p-8 text-center shadow-2xs">
        <div className="bg-destructive/10 text-destructive mb-4 flex size-12 items-center justify-center rounded-full">
          <AlertTriangle className="size-6" />
        </div>
        <h2 className="text-foreground mb-2 text-lg font-bold">
          Đã có lỗi xảy ra
        </h2>
        <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
          {error.message ||
            "Không thể tải trang lúc này. Vui lòng thử lại sau giây lát."}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button type="button" onClick={reset} className="gap-2">
            <RotateCcw className="size-4" />
            Thử lại
          </Button>
          <Link href="/" className={buttonVariants({ variant: "outline" })}>
            Về trang chủ
          </Link>
        </div>
      </div>
    </div>
  );
}
