"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { NAV } from "@/lib/nav";

const collections = [
  { label: "Foundations", paths: ["/kanji", "/vocabulary", "/grammar"] },
  { label: "Comprehension", paths: ["/reading", "/listening"] },
  { label: "Expression", paths: ["/speaking", "/writing", "/tutor"] },
];

export function SkillCarousel() {
  const [group, setGroup] = useState(0);
  return <section aria-label="Explore skills" className="skill-panel">
    <div className="skill-segments" role="group" aria-label="Skill group">
      {collections.map(({ label }, i) => <button key={label} type="button" aria-pressed={group === i} onClick={() => setGroup(i)}>{label}</button>)}
    </div>
    <SkillRow key={group} group={group} />
  </section>;
}

function SkillRow({ group }: { group: number }) {
  const paths = collections[group]!.paths;
  const initial = paths.length === 3 ? 1 : 0;
  const [active, setActive] = useState(initial);
  const rail = useRef<HTMLDivElement | null>(null);
  const attachRail = useCallback((el: HTMLDivElement | null) => {
    rail.current = el;
    if (el) el.scrollLeft = initial * (el.children[0] as HTMLElement).offsetWidth;
  }, [initial]);
  function move(i: number) {
    const el = rail.current;
    if (el) el.scrollTo({ left: i * (el.children[0] as HTMLElement).offsetWidth, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  return <div className="skill-stage">
    <div className="skill-rail" ref={attachRail} onScroll={({ currentTarget: el }) => setActive(Math.max(0, Math.min(paths.length - 1, Math.round(el.scrollLeft / (el.children[0] as HTMLElement).offsetWidth))))}>
      {paths.map((path, i) => {
        const skill = NAV.find(n => n.href === path)!;
        return <Link key={path} href={path} className="skill-slide" data-active={i === active}>
          <span className="orb" data-tone={(group + i) % 4} aria-hidden="true"><span className="orb-action"><ArrowRight size={20}/></span></span>
          <span>{skill.label}</span><small lang="ja">{skill.labelJa}</small>
        </Link>;
      })}
    </div>
    <div className="skill-arrows">
      <button type="button" aria-label="Previous skill" disabled={!active} onClick={() => move(active - 1)}><ChevronLeft size={16}/></button>
      <button type="button" aria-label="Next skill" disabled={active === paths.length - 1} onClick={() => move(active + 1)}><ChevronRight size={16}/></button>
    </div>
  </div>;
}
