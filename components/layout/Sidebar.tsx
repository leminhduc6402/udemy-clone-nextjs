"use client";
import { menuItems } from "@/constants";
import Link from "next/link";
import { TMenuItem } from "@/types";
import { Suspense } from "react";
import { ActiveLink, ModeToggle } from "../common";
import { useAuth, UserButton } from "@clerk/nextjs";
import { LoginIcon } from "../icons";

export default function Sidebar() {
  const { userId } = useAuth();
  return (
    <Suspense fallback={<div className="w-75" />}>
      <div className="bg-sidebar text-sidebar-foreground border-sidebar-border hidden flex-col border-r px-4 py-2 lg:flex">
        <Link href="/" className="mb-5 text-3xl font-bold">
          Educamy
        </Link>
        <ul>
          {menuItems.map((item, index) => (
            <MenuItem key={index} {...item} />
          ))}
        </ul>
        <div className="mt-auto flex items-center justify-end gap-4">
          <ModeToggle />
          {!userId ? (
            <Link
              href="/sign-in"
              className="bg-primary flex size-8 items-center justify-center rounded-lg text-white"
            >
              <LoginIcon className="size-5" />
            </Link>
          ) : (
            <UserButton />
          )}
        </div>
      </div>
    </Suspense>
  );
}

export function MenuItem({
  url,
  title,
  icon,
  onlyIcon,
}: TMenuItem & { onlyIcon?: boolean }) {
  return (
    <li>
      <ActiveLink url={url}>
        {icon}
        {!onlyIcon && title}
      </ActiveLink>
    </li>
  );
}
