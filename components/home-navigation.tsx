"use client";

import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "./theme-toggle";

type HomeLink = { label: string; href: string; reaction: string };
const sceneImages = ["/mascots/kamran-navbar-scenes.webp", "/mascots/kamran-projects.webp"];

export function HomeNavigation({ links }: { links: readonly HomeLink[] }) {
  const header = useRef<HTMLElement>(null);
  const loadingScenes = useRef(false);
  const [scenesReady, setScenesReady] = useState(false);
  const [current, setCurrent] = useState<string | undefined>(links[0]?.href);

  useEffect(() => {
    const element = header.current;
    if (!element) return;

    const sections = links.flatMap(({ href }) => {
      const section = href.startsWith("#") && document.getElementById(href.slice(1));
      return section ? [section] : [];
    });
    let frame = 0;

    const update = () => {
      frame = 0;
      const first = sections[0];
      if (!first) return;
      const edge = element.getBoundingClientRect().bottom;
      const offset = Number.parseFloat(getComputedStyle(first).scrollMarginBlockStart);
      const threshold = Math.max(edge, offset) + 1;
      const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      if (atBottom) {
        const focused = sections.find((section) => section === document.activeElement);
        const heading = focused?.getBoundingClientRect().top ?? -1;
        const last = sections.at(-1);
        const bottomSection = focused && heading >= edge && heading < window.innerHeight ? focused : last;
        setCurrent(bottomSection && bottomSection.getBoundingClientRect().bottom > edge ? `#${bottomSection.id}` : undefined);
        return;
      }

      let visible = first;
      for (const section of sections.slice(1)) {
        if (section.getBoundingClientRect().top > threshold) break;
        visible = section;
      }
      const pastLastSection = visible === sections.at(-1) && visible.getBoundingClientRect().bottom < threshold;
      setCurrent(pastLastSection ? undefined : `#${visible.id}`);
    };

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    const resize = new ResizeObserver(() => {
      element.parentElement?.style.setProperty("--section-scroll-offset", `${Math.ceil(element.offsetHeight + 11)}px`);
      scheduleUpdate();
    });

    resize.observe(element);
    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    return () => {
      resize.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, [links]);

  async function loadScenes() {
    if (loadingScenes.current || scenesReady) return;
    loadingScenes.current = true;

    try {
      await Promise.all(sceneImages.map((source) => {
        const image = new Image();
        image.src = source;
        return image.decode();
      }));
      setScenesReady(true);
    } catch {
      // Keep the idle portrait visible and retry on the next interaction.
    } finally {
      loadingScenes.current = false;
    }
  }

  return (
    <header ref={header} className="portfolio-shell home-header" data-scenes-ready={scenesReady ? "true" : undefined}>
      <ThemeToggle />
      <nav aria-label="Portfolio">
        <ul role="list">
          {links.map(({ label, href, reaction }) => (
            <li key={href}>
              <a
                href={href}
                data-mascot-reaction={reaction}
                aria-current={href === current ? "location" : undefined}
                onFocus={(event) => {
                  if (reaction !== "intro" && event.currentTarget.matches(":focus-visible")) void loadScenes();
                }}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse" && reaction !== "intro") void loadScenes();
                }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
