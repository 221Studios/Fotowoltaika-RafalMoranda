"use client";

import styles from "./Button.module.css";

import { useRef } from "react";
import { FiArrowRight } from "react-icons/fi";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { withBasePath } from "@/lib/withBasePath";

gsap.registerPlugin(useGSAP, SplitText);

const DURATION = 0.3;
const STAGGER = 0.035;

export default function Button({
  variant = "primary",
  href = "#",
  children,
  className = "",
  showArrow = true,
}) {
  const rootRef = useRef(null);
  const labelRef = useRef(null);

  useGSAP(() => {
    const root = rootRef.current;
    const label = labelRef.current;
    if (!root || !label) return;

    const desktopMq = window.matchMedia("(min-width: 769px)");
    let split = null;
    let unbind = null;
    let alive = true;

    const teardown = () => {
      unbind?.();
      unbind = null;
      if (split) {
        split.revert();
        split = null;
      }
    };

    const bind = () => {
      teardown();
      if (!alive || !desktopMq.matches) return;

      split = new SplitText(label, {
        aria: "none",
        type: "words",
        mask: "words",
        wordsClass: styles.word,
      });
      split.masks.forEach((mask) => {
        mask.style.display = "inline-block";
        mask.style.verticalAlign = "bottom";
      });
      const words = split.words;
      if (!words?.length) {
        teardown();
        return;
      }

      const applyShift = () => {
        if (!alive || !split) return;
        const wordHeights = words.map((word) => word.offsetHeight);
        words.forEach((word, index) => {
          word.style.setProperty("--shift", `${wordHeights[index]}px`);
        });
      };

      applyShift();
      document.fonts?.ready.then(applyShift);

      const play = (enter) => {
        if (!split) return;
        gsap.to(words, {
          y: (_index, word) => (enter ? word.offsetHeight : 0),
          duration: DURATION,
          ease: "power1.inOut",
          stagger: STAGGER,
          overwrite: "auto",
        });
      };

      const onEnter = () => play(true);
      const onLeave = () => play(false);
      root.addEventListener("mouseenter", onEnter);
      root.addEventListener("mouseleave", onLeave);
      root.addEventListener("focusin", onEnter);
      root.addEventListener("focusout", onLeave);
      unbind = () => {
        root.removeEventListener("mouseenter", onEnter);
        root.removeEventListener("mouseleave", onLeave);
        root.removeEventListener("focusin", onEnter);
        root.removeEventListener("focusout", onLeave);
      };
    };

    bind();
    desktopMq.addEventListener("change", bind);

    return () => {
      alive = false;
      desktopMq.removeEventListener("change", bind);
      teardown();
    };
  });

  const classNames = [styles.button, styles[variant], className]
    .filter(Boolean)
    .join(" ");
  const resolvedHref = withBasePath(href);

  return (
    <a ref={rootRef} href={resolvedHref} className={classNames}>
      <span ref={labelRef} className={styles.label}>
        {children}
      </span>
      {showArrow && (
        <span className={styles.arrow} aria-hidden="true">
          <FiArrowRight />
        </span>
      )}
    </a>
  );
}
