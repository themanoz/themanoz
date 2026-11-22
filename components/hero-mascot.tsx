"use client";

import Image from "next/image";
import { Mascot } from "page-mascot";
import { useSyncExternalStore } from "react";

const mascotSize = 116;
const interactiveQuery = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function subscribeToPointerPreference(listener: () => void) {
  const query = window.matchMedia(interactiveQuery);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}

function canAnimateMascot() {
  return window.matchMedia(interactiveQuery).matches;
}

export function HeroMascot() {
  const interactive = useSyncExternalStore(subscribeToPointerPreference, canAnimateMascot, () => false);

  return interactive ? (
    <Mascot
      className="hero-portrait"
      label="Kam mascot"
      size={mascotSize}
      directions="/mascots/kamran-directions.webp"
      reactions="/mascots/kamran-reactions.webp"
    />
  ) : (
    <Image
      className="hero-portrait"
      src="/mascots/kamran-still.png"
      alt=""
      width={mascotSize}
      height={mascotSize}
      unoptimized
    />
  );
}
