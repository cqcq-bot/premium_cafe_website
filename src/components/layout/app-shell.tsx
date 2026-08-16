"use client";

import * as React from "react";
import { gsap } from "gsap";
import { cn } from "@/utils/cn";
import { FloatingActions } from "@/components/navigation/floating-actions";
import { BrandIntro } from "@/components/intro/BrandIntro";
import { SmoothScroll } from "./smooth-scroll";

type AppShellProps = React.ComponentPropsWithoutRef<"div"> & {
  header?: React.ReactNode;
  footer?: React.ReactNode;
};

export function AppShell({ className, children, header, footer, ...props }: AppShellProps) {
  const revealHero = () => {
    const hero = document.querySelector<HTMLElement>("[data-loading-hero]");
    if (!hero) return;

    gsap.fromTo(
      hero,
      { autoAlpha: 0, y: 28, filter: "blur(14px)" },
      { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1.1, ease: "power3.out" },
    );
  };

  return <SmoothScroll><BrandIntro onFinished={revealHero} /><div className={cn("app-shell", className)} {...props}>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="app-shell__header" aria-label="Site header">{header}</header>
    <main className="app-shell__main" id="main-content">{children}</main>
    <footer className="app-shell__footer" aria-label="Site footer">{footer}</footer>
    <FloatingActions />
  </div></SmoothScroll>;
}
