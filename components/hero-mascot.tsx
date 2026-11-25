"use client";

import Image from "next/image";
import { Mascot } from "page-mascot";
import { useEffect, useState, useSyncExternalStore } from "react";

const mascotSize = 116;
const interactiveQuery = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const directions = "/mascots/kamran-directions-ui.webp";
const reactions = "/mascots/kamran-reactions-ui.webp";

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
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!interactive || ready) return;
    let active = true;
    const assets = [directions, reactions].map((source) => {
      const image = new window.Image();
      image.src = source;
      return image.decode();
    });

    void Promise.all(assets).then(() => {
      if (active) setReady(true);
    }).catch(() => {
      // Leave the still portrait in place when an atlas cannot load.
    });

    return () => { active = false; };
  }, [interactive, ready]);

  return interactive && ready ? (
    <Mascot
      className="hero-portrait"
      label="Kam mascot"
      size={mascotSize}
      directions={directions}
      reactions={reactions}
    />
  ) : (
    <Image
      className="hero-portrait"
      src="/mascots/kamran-still-ui.webp"
      alt=""
      width={mascotSize}
      height={mascotSize}
      loading="eager"
      unoptimized
    />
  );
}
