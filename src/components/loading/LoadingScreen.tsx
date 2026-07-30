"use client";

import { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";

import { brand } from "@/config/brand";
import styles from "./loading-screen.module.css";

export interface LoadingScreenHandle {
  isFinished: boolean;
}

export interface LoadingScreenProps {
  onFinished?: () => void;
  onExitStart?: () => void;
  onExitComplete?: () => void;
}

export const LoadingScreen = forwardRef<LoadingScreenHandle, LoadingScreenProps>(
  function LoadingScreen({ onFinished, onExitStart, onExitComplete }, ref) {
    const [progress, setProgress] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    const onFinishedRef = useRef(onFinished);
    const onExitStartRef = useRef(onExitStart);
    const onExitCompleteRef = useRef(onExitComplete);
    const screenRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const logoRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      onFinishedRef.current = onFinished;
      onExitStartRef.current = onExitStart;
      onExitCompleteRef.current = onExitComplete;
    }, [onFinished, onExitStart, onExitComplete]);

    useImperativeHandle(ref, () => ({ isFinished }), [isFinished]);

    useLayoutEffect(() => {
      if (!screenRef.current || !videoRef.current || !logoRef.current || !contentRef.current) return;

      const progressState = { value: 0 };
      const context = gsap.context(() => {
        gsap.set(logoRef.current, { autoAlpha: 0, scale: 0.96 });
        gsap.set(videoRef.current, { scale: 1 });

        gsap.to(progressState, {
          value: 100,
          duration: 2.4,
          ease: "power2.out",
          onUpdate: () => setProgress(progressState.value),
          onComplete: () => {
            setProgress(100);
            setIsFinished(true);
            onFinishedRef.current?.();
            onExitStartRef.current?.();

            gsap.timeline()
              .to({}, { duration: 0.3 })
              .to(logoRef.current, { autoAlpha: 1, scale: 1, duration: 0.55, ease: "power2.out" }, "logo")
              .to(videoRef.current, { scale: 1.05, duration: 1.1, ease: "power3.inOut" }, "logo")
              .to(contentRef.current, { autoAlpha: 0, y: 10, duration: 0.45, ease: "power2.in" }, "logo+=0.08")
              .to(screenRef.current, { autoAlpha: 0, duration: 0.8, ease: "power2.inOut", onComplete: () => {
                if (screenRef.current) screenRef.current.style.pointerEvents = "none";
                onExitCompleteRef.current?.();
              } });
          },
        });
      }, screenRef);

      return () => context.revert();
    }, []);

    return (
      <div ref={screenRef} className={styles.loadingScreen} aria-live="polite" aria-label="Loading Premium Cafe">
        <video
          ref={videoRef}
          className={styles.video}
          src="/videos/loading-coffee.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className={styles.scrim} aria-hidden="true" />
        <div ref={logoRef} className={styles.logo} aria-label={`${brand.identity.logo.wordmark} logo`}>
          <span className={styles.logoMark} aria-hidden="true">{brand.identity.logo.mark}</span>
          <span>{brand.identity.logo.wordmark}</span>
        </div>
        <div ref={contentRef} className={styles.content}>
          <p className={styles.brand}>Premium Cafe</p>
          <p className={styles.progress}>{Math.round(progress)}%</p>
        </div>
      </div>
    );
  },
);

LoadingScreen.displayName = "LoadingScreen";
