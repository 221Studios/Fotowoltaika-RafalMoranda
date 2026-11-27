"use client";

import styles from "./FocusAreas.module.css";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import Copy from "@/components/Copy";
import SectionHeader from "@/components/SectionHeader";
import Link from "next/link";
import {
  SunIcon,
  BoltIcon,
  EyeIcon,
} from "@unlocalhosted/dither-icons";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const ICON_LOOP_MS = 1800;

const CLIP_START = "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)";
const CLIP_END = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";

const CARDS = [
  {
    index: "01",
    title: "Fotowoltaika",
    copy: "Projekt i montaż instalacji PV dla domu i firmy, z możliwością doboru magazynu energii.",
    href: "/fotowoltaika",
    Icon: SunIcon,
    cardClass: styles.accent,
  },
  {
    index: "02",
    title: "Instalacje elektryczne",
    copy: "Nowe instalacje, modernizacje i przeróbki dla domu oraz firmy.",
    href: "/elektryka",
    Icon: BoltIcon,
    cardClass: styles.dark,
  },
  {
    index: "03",
    title: "Monitoring CCTV",
    copy: "Projekt i montaż kamer, rejestratorów, podgląd obrazu i serwis systemu.",
    href: "/cctv",
    Icon: EyeIcon,
    cardClass: styles.light,
  },
];

export default function FocusAreas() {
  const rootRef = useRef(null);
  const [replayKey, setReplayKey] = useState(1);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let timer = null;
    const startLoop = () => {
      if (timer !== null) return;
      timer = setInterval(() => {
        setReplayKey((key) => key + 1);
      }, ICON_LOOP_MS);
    };
    const stopLoop = () => {
      if (timer === null) return;
      clearInterval(timer);
      timer = null;
    };

    if (typeof IntersectionObserver === "undefined") {
      startLoop();
      return stopLoop;
    }

    const observer = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? startLoop() : stopLoop()),
      { rootMargin: "-160px 0px -160px 0px" },
    );
    observer.observe(root);

    return () => {
      observer.disconnect();
      stopLoop();
    };
  }, []);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const cards = gsap.utils.toArray(`.${styles.area}`);
      if (!cards.length) return;

      let active = true;
      let visibilityObserver = null;
      const splits = [];
      let tween = null;

      const setup = async () => {
        try {
          await document.fonts.ready;
        } catch {

        }
        if (!active || !rootRef.current) return;

        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: root,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        });
        tween = tl;

        cards.forEach((card, index) => {
          const icon = card.querySelector(`.${styles.icon}`);
          const texts = card.querySelectorAll("h2, p");
          const cardSplits = gsap.utils.toArray(texts).map((element) =>
            SplitText.create(element, {
              aria: "none",
              type: "lines",
              mask: "lines",
              linesClass: styles.line,
              lineThreshold: 0.1,
            }),
          );
          splits.push(...cardSplits);
          const lines = cardSplits.flatMap((split) => split.lines ?? []);

          gsap.set(card, { clipPath: CLIP_START });
          if (icon) gsap.set(icon, { scale: 0, transformOrigin: "center", force3D: false });
          if (lines.length) gsap.set(lines, { yPercent: 110 });

          const at = index * 0.15;
          tl.to(card, { clipPath: CLIP_END, duration: 0.9 }, at);
          if (icon) {
            tl.to(
              icon,
              {
                scale: 1,
                duration: 0.6,
                force3D: false,
                onComplete: () => gsap.set(icon, { clearProps: "transform" }),
              },
              at + 0.15,
            );
          }
          if (lines.length) {
            tl.to(
              lines,
              { yPercent: 0, duration: 0.75, stagger: 0.08 },
              at + 0.2,
            );
          }
        });

        ScrollTrigger.refresh();
      };

      if (typeof IntersectionObserver === "undefined") {
        setup();
      } else {
        visibilityObserver = new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) return;
            visibilityObserver?.disconnect();
            visibilityObserver = null;
            setup();
          },
          { rootMargin: "0px 0px -160px 0px" },
        );
        visibilityObserver.observe(root);
      }

      return () => {
        active = false;
        visibilityObserver?.disconnect();
        tween?.kill();
        splits.forEach((split) => split.revert());
      };
    },
    { scope: rootRef, dependencies: [] },
  );

  return (
    <div ref={rootRef} className={styles.focusAreas}>
      <Copy variant="flicker">
        <SectionHeader
          bullet
          left="Jak możemy Ci pomóc"
          right="Główne obszary działania"
        />
      </Copy>
      <div className={`container ${styles.inner}`}>
        {CARDS.map(({ index, title, copy, href, Icon, cardClass }) => (
          <Link key={index} href={href} className={`${styles.area} ${cardClass}`}>
            <div className={styles.top}>
              <div className={`di-trigger ${styles.icon}`}>
                <Icon
                  size={80}
                  texture="dither"
                  animate
                  replayKey={replayKey}
                />
              </div>
              <p className="mono sm">{index}</p>
            </div>
            <div className={styles.copy}>
              <h2 className={styles.areaTitle}>{title}</h2>
              <p>{copy}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
