import type { LucideIcon } from "lucide-react";
import {
  Home,
  RotateCcw,
  Languages,
  Library,
  SquareSigma,
  BookText,
  Headphones,
  Mic,
  PenLine,
  Sparkles,
  User,
  Settings,
  Search,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  labelJa: string;
  icon: LucideIcon;
  group: "study" | "skills" | "you";
  /** Show in the mobile bottom navigation. */
  primary?: boolean;
}

/** The platform's information architecture — one source of truth for the rail,
 *  the bottom nav, the command palette, and section titles. */
export const NAV: NavItem[] = [
  { href: "/", label: "Home", labelJa: "ホーム", icon: Home, group: "study", primary: true },
  {
    href: "/review",
    label: "Review",
    labelJa: "復習",
    icon: RotateCcw,
    group: "study",
    primary: true,
  },
  {
    href: "/kanji",
    label: "Kanji",
    labelJa: "漢字",
    icon: Languages,
    group: "skills",
    primary: true,
  },
  { href: "/vocabulary", label: "Vocabulary", labelJa: "語彙", icon: Library, group: "skills" },
  { href: "/grammar", label: "Grammar", labelJa: "文法", icon: SquareSigma, group: "skills" },
  { href: "/reading", label: "Reading", labelJa: "読解", icon: BookText, group: "skills" },
  { href: "/listening", label: "Listening", labelJa: "聴解", icon: Headphones, group: "skills" },
  { href: "/speaking", label: "Speaking", labelJa: "会話", icon: Mic, group: "skills" },
  { href: "/writing", label: "Writing", labelJa: "かな", icon: PenLine, group: "skills" },
  { href: "/tutor", label: "Tutor", labelJa: "先生", icon: Sparkles, group: "skills" },
  { href: "/profile", label: "Profile", labelJa: "記録", icon: User, group: "you", primary: true },
  { href: "/settings", label: "Settings", labelJa: "設定", icon: Settings, group: "you" },
];

export const SearchIcon = Search;

export const NAV_GROUPS: { id: NavItem["group"]; label: string }[] = [
  { id: "study", label: "Study" },
  { id: "skills", label: "Skills" },
  { id: "you", label: "You" },
];

export function sectionTitle(pathname: string): { label: string; labelJa: string } {
  if (pathname === "/") return { label: "Home", labelJa: "ホーム" };
  const match = NAV.filter((n) => n.href !== "/").find((n) => pathname.startsWith(n.href));
  return match
    ? { label: match.label, labelJa: match.labelJa }
    : { label: "H-Bridge", labelJa: "日本語" };
}
