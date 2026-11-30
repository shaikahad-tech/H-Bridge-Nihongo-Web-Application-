"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

const StudyFrame = dynamic(() => import("./StudyFrame"));

export function AppFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/" || pathname.startsWith("/jlpt/") || pathname.startsWith("/guides/") || ["/about","/credits","/editorial-policy"].includes(pathname) || pathname === "/login" || pathname === "/consent" || pathname === "/privacy" || pathname === "/terms" || pathname === "/cookies") return <>{children}</>;
  return <StudyFrame>{children}</StudyFrame>;
}
