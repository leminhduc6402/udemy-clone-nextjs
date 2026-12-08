import { cn } from "cn";
import React from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
};

const Heading = ({ children, className = "" }: Props) => {
  return (
    <h1 className={cn("text-2xl font-bold lg:text-3xl", className)}>
      {children}
    </h1>
  );
};

export default Heading;
