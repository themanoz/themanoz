"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const cycleInterval = 2000;

const skillGroups = [
  [
    { name: "React", icon: "react" },
    { name: "Next.js", icon: "nextdotjs" },
    { name: "TypeScript", icon: "typescript" },
  ],
  [
    { name: "Node.js", icon: "nodedotjs" },
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "Docker", icon: "docker" },
  ],
] as const;

type Skill = (typeof skillGroups)[number][number];

function subscribeToReducedMotion(listener: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}

function prefersReducedMotion() {
  return window.matchMedia(reducedMotionQuery).matches;
}

function SkillItem({ skill, motion }: { skill: Skill; motion?: "enter" | "exit" }) {
  return (
    <span className="skill-strip-item" data-motion={motion}>
      {/* The local SVG logos are sized by CSS and have a visible text label. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/skills/${skill.icon}.svg`} alt="" width={20} height={20} />
      <span>{skill.name}</span>
    </span>
  );
}

export function SkillsStrip() {
  const reducedMotion = useSyncExternalStore(subscribeToReducedMotion, prefersReducedMotion, () => true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => setStep((currentStep) => currentStep + 1), cycleInterval);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  const visibleStep = reducedMotion ? 0 : step;
  const current = visibleStep % skillGroups.length;
  const previous = visibleStep === 0 ? null : skillGroups[(visibleStep - 1) % skillGroups.length];

  return (
    <div className="skill-strip-grid" aria-hidden="true">
      {skillGroups[current].map((skill, index) => (
        <div className="skill-strip-cell" key={index}>
          {previous && <SkillItem key={`exit-${previous[index].icon}`} skill={previous[index]} motion="exit" />}
          <SkillItem key={skill.icon} skill={skill} motion={previous ? "enter" : undefined} />
        </div>
      ))}
    </div>
  );
}
