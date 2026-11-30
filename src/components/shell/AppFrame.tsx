"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

const StudyFrame = dynamic(() => import("./StudyFrame"));

export function AppFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/login" || pathname === "/consent" || pathname === "/privacy" || pathname === "/terms" || pathname === "/cookies") return <>{children}</>;
  return <StudyFrame>{children}</StudyFrame>;
}
