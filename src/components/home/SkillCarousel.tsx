"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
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
  const slideWidth = useRef(0);
  useLayoutEffect(() => {
    const el = rail.current;
    const slide = el?.firstElementChild as HTMLElement | null;
    if (!el || !slide) return;
    slideWidth.current = slide.offsetWidth;
    el.scrollLeft = initial * slideWidth.current;
    const observer = new ResizeObserver(() => { slideWidth.current = slide.offsetWidth; });
    observer.observe(slide);
    return () => observer.disconnect();
  }, [initial]);
  function move(i: number) {
    const el = rail.current;
    if (el) el.scrollTo({ left: i * (slideWidth.current || 1), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  return <div className="skill-stage">
    <div className="skill-rail" ref={rail} onScroll={({ currentTarget: el }) => setActive(Math.max(0, Math.min(paths.length - 1, Math.round(el.scrollLeft / (slideWidth.current || 1)))))}>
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
