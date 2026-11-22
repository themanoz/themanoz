"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";

type Section = { id: string; title: string };

export function SectionMenu({ sections }: { sections: readonly Section[] }) {
  const indexId = useId();
  const toggle = useRef<HTMLButtonElement>(null);
  const [expanded, setExpanded] = useState(false);

  return (
    <header
      className="shell site-header"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && expanded) {
          event.preventDefault();
          setExpanded(false);
          toggle.current?.focus();
        }
      }}
    >
      <Link className="site-name" href="/">Manoj Bonala</Link>
      <button
        ref={toggle}
        type="button"
        className="section-menu-toggle"
        aria-expanded={expanded}
        aria-controls={indexId}
        onClick={() => setExpanded((previous) => !previous)}
      >
        {expanded ? "Close" : "Menu"}
      </button>
      <nav id={indexId} aria-label="Page sections" className="section-index" data-expanded={expanded}>
        <ul role="list">
          {sections.map(({ id, title }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  document.getElementById(id)?.focus({ preventScroll: true });
                  setExpanded(false);
                }}
              >
                {title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
