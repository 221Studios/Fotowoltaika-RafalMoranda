"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import SectionHeader from "@/components/SectionHeader";
import styles from "./kalisz.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function KaliszLocalIntro() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const leftColumn = section.querySelector("[data-local-intro-left]");
      const rightColumn = section.querySelector("[data-local-intro-right]");
      const headerLabels = section.querySelectorAll("[data-copy-text]");
      const leftTargets = [headerLabels[0], leftColumn].filter(Boolean);
      const rightTargets = [headerLabels[1], rightColumn].filter(Boolean);

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set([...leftTargets, ...rightTargets], {
          clearProps: "transform,opacity,visibility",
        });
        return;
      }

      gsap.set(leftTargets, {
        x: (_, element) => -(element.getBoundingClientRect().right + 40),
        autoAlpha: 0,
        willChange: "transform,opacity",
      });
      gsap.set(rightTargets, {
        x: (_, element) =>
          window.innerWidth - element.getBoundingClientRect().left + 40,
        autoAlpha: 0,
        willChange: "transform,opacity",
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          once: true,
        },
      });

      timeline
        .to(
          leftTargets,
          {
            x: 0,
            autoAlpha: 1,
            duration: 1.1,
            ease: "power3.out",
            stagger: 0.08,
            clearProps: "transform,opacity,visibility,willChange",
          },
          0,
        )
        .to(
          rightTargets,
          {
            x: 0,
            autoAlpha: 1,
            duration: 1.1,
            ease: "power3.out",
            stagger: 0.08,
            clearProps: "transform,opacity,visibility,willChange",
          },
          0.08,
        );

      return () => {
        timeline.scrollTrigger?.kill();
        timeline.kill();
      };
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className={styles.intro}
      aria-labelledby="fotowoltaika-kalisz-lokalnie"
    >
      <SectionHeader
        bullet
        left="Kompleksowa instalacja"
        right="Fotowoltaika · Kalisz"
      />
      <div className={`container ${styles.introInner}`}>
        <div className={styles.localIntroGrid}>
          <div data-local-intro-left>
            <p className={`mono ${styles.localEyebrow}`}>
              Od projektu do serwisu
            </p>
            <h2 id="fotowoltaika-kalisz-lokalnie">
              Fotowoltaika dopasowana do budynku w Kaliszu
            </h2>
          </div>
          <div className={styles.localIntroCopy} data-local-intro-right>
            <p>
              Projektujemy i montujemy fotowoltaikę w Kaliszu, powiecie
              kaliskim i okolicznych miejscowościach. Zaczynamy od zużycia
              energii, możliwości montażowych, zacienienia i sposobu korzystania
              z prądu - nie od przypadkowego doboru liczby paneli.
            </p>
            <p>
              Uwzględniamy przyszłe potrzeby, takie jak pompa ciepła,
              klimatyzacja czy ładowanie samochodu. Na bezpłatne oględziny,
              montaż i późniejszy serwis przyjeżdża nasza ekipa z bazy w Cekowie
              Kolonii.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
