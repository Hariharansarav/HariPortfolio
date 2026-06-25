import type { NextPage } from "next";
import Header from "./header";

export type FrameComponent4Type = {
  className?: string;
};

const FrameComponent4: NextPage<FrameComponent4Type> = ({ className = "" }) => {
  return <Header className={className} />;
};

export default FrameComponent4;
