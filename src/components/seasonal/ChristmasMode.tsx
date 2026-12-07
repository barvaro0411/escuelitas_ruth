import type { ReactNode } from "react";

export default function ChristmasMode({
  children,
}: {
  children: ReactNode;
}) {
  return <div className="navidad-only">{children}</div>;
}
