"use client";
import { COMMON_CLASSNAME } from "@/constants";
import { TActiveLinkProps } from "@/types";
import { cn } from "cn";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

const ActiveLinkInner = ({ url, children }: TActiveLinkProps) => {
  const pathname = usePathname();
  const isActive = url === "/" ? pathname === "/" : pathname.startsWith(url);

  return (
    <Link
      href={url}
      className={cn(
        COMMON_CLASSNAME.activeLink.base,
        isActive
          ? COMMON_CLASSNAME.activeLink.active
          : COMMON_CLASSNAME.activeLink.inactive
      )}
    >
      {children}
    </Link>
  );
};

const ActiveLink = ({ url, children }: TActiveLinkProps) => {
  return (
    <Suspense
      fallback={
        <Link
          href={url}
          className={cn(
            COMMON_CLASSNAME.activeLink.base,
            COMMON_CLASSNAME.activeLink.inactive
          )}
        >
          {children}
        </Link>
      }
    >
      <ActiveLinkInner url={url}>{children}</ActiveLinkInner>
    </Suspense>
  );
};

export default ActiveLink;
