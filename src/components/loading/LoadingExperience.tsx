"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap } from "gsap";

import { LoadingScreen } from "./LoadingScreen";

interface LoadingExperienceProps {
  children: ReactNode;
}

export function LoadingExperience({ children }: LoadingExperienceProps) {
  const [isLoading, setIsLoading] = useState(true);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const revealHero = () => {
    const hero = contentRef.current?.querySelector<HTMLElement>("[data-loading-hero]");
    if (!hero) return;

    document.body.style.overflow = "";
    gsap.fromTo(
      hero,
      { autoAlpha: 0, y: 28, filter: "blur(14px)" },
      { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1.1, ease: "power3.out" },
    );
  };

  return (
    <>
      {isLoading && <LoadingScreen onExitStart={revealHero} onExitComplete={() => setIsLoading(false)} />}
      <div ref={contentRef}>{children}</div>
    </>
  );
}

