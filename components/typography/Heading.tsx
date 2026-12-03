import React from "react";

type Props = {
  children: React.ReactNode;
};

const Heading = ({ children }: Props) => {
  return <h1 className="text-2xl font-bold lg:text-3xl">{children}</h1>;
};

export default Heading;
