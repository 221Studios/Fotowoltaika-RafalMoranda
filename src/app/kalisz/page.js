import Image from "next/image";
import Link from "next/link";

import Copy from "@/components/Copy";
import InstallationCard from "@/components/InstallationCard/InstallationCard";
import JsonLd from "@/components/JsonLd";
import { INSTALLATIONS } from "@/data/installations";
import { withBasePath } from "@/lib/withBasePath";
import { createPageMetadata, createServiceSchema } from "@/lib/site";
import KaliszLocalIntro from "./KaliszLocalIntro";
import styles from "./kalisz.module.css";

const KALISZ_INSTALLATIONS = INSTALLATIONS.filter(
  ({ location }) => location === "Kalisz",
);

const PHOTOVOLTAICS_SCOPE = [
  {
    number: "1",
    description:
      "Najpierw sprawdzamy rachunki za prąd i warunki na miejscu. Na tej podstawie dobieramy moc, moduły, falownik i sposób montażu.",
  },
  {
    number: "2",
    description:
      "Montujemy panele na dachach i na gruncie. Jeśli instalacja ma współpracować z magazynem energii, dobieramy jego pojemność do zużycia prądu i potrzeb domowników.",
  },
  {
    number: "3",
    description:
      "Całość montuje i uruchamia nasza ekipa. Wykonujemy zabezpieczenia, konfigurujemy falownik i sprawdzamy działanie instalacji.",
  },
  {
    number: "4",
    description:
      "Przygotowujemy zgłoszenie do operatora. Zajmujemy się też rozbudową, diagnostyką i serwisem działających instalacji.",
  },
];

const PROCESS = [
  {
    number: "01",
    title: "Bezpłatna konsultacja",
    description:
      "Pytamy o budynek, dotychczasowe zużycie prądu i planowane urządzenia. Warto mieć pod ręką ostatni rachunek za energię.",
  },
  {
    number: "02",
    title: "Oględziny w Kaliszu",
    description:
      "Na miejscu sprawdzamy dach lub teren pod konstrukcję, zacienienie i możliwość podłączenia instalacji. Dojazd na oględziny i wycena są bezpłatne.",
  },
  {
    number: "03",
    title: "Dobór i montaż",
    description:
      "Po oględzinach dobieramy urządzenia i ustalamy zakres prac. Montaż, zabezpieczenia i uruchomienie wykonuje nasza ekipa.",
  },
  {
    number: "04",
    title: "Formalności po montażu",
    description:
      "Po montażu przygotowujemy zgłoszenie mikroinstalacji do operatora. Pomagamy też w ustawieniu systemu i odpowiadamy na pytania po uruchomieniu.",
  },
];

const FAQ = [
  {
    question: "Czy montujecie fotowoltaikę na terenie Kalisza?",
    answer:
      "Tak. Nasze biuro i magazyn są w Cekowie, skąd dojeżdżamy do Kalisza i miejscowości w powiecie kaliskim. Wykonujemy oględziny, montaż i serwis. Na tej stronie pokazujemy też nasze realizacje z Kalisza.",
  },
  {
    question: "Jak dobrać moc instalacji fotowoltaicznej do domu lub firmy?",
    answer:
      "Sprawdzamy roczne zużycie prądu, sposób korzystania z energii w ciągu dnia i planowane urządzenia, na przykład pompę ciepła lub samochód elektryczny. Bierzemy też pod uwagę powierzchnię, kierunek i zacienienie dachu albo warunki montażu na gruncie.",
  },
  {
    question: "Czy można zamówić fotowoltaikę z magazynem energii?",
    answer:
      "Tak. Projektujemy fotowoltaikę razem z magazynem energii. Jego pojemność dobieramy do mocy instalacji, zużycia prądu i tego, czy ma również zasilać wybrane obwody podczas awarii.",
  },
  {
    question: "Czy zajmujecie się zgłoszeniem instalacji do operatora?",
    answer:
      "Tak. Po montażu przygotowujemy dokumenty i na podstawie pełnomocnictwa zgłaszamy mikroinstalację do operatora. Przy instalacji o mocy powyżej 6,5 kW organizujemy również uzgodnienie projektu z rzeczoznawcą do spraw zabezpieczeń przeciwpożarowych i zawiadomienie Państwowej Straży Pożarnej.",
  },
  {
    question: "Czy panele można zamontować na dachu i na gruncie?",
    answer:
      "Tak. Montujemy panele na dachach i na gruncie. Podczas oględzin sprawdzamy dostępną powierzchnię, kierunek ustawienia, zacienienie i stan dachu albo miejsce pod konstrukcję gruntową.",
  },
  {
    question: "Czy konsultacja i oględziny fotowoltaiki w Kaliszu są bezpłatne?",
    answer:
      "Tak. Pierwsza rozmowa, dojazd na oględziny i wycena w Kaliszu oraz powiecie kaliskim są bezpłatne. Termin ustalamy po krótkiej rozmowie o budynku i planowanej instalacji.",
  },
  {
    question: "Jak przygotować się do pierwszej rozmowy?",
    answer:
      "Przygotuj adres, informację, czy chodzi o dom czy firmę, oraz dane o zużyciu prądu z rachunku. Powiedz też, jeśli planujesz pompę ciepła, klimatyzację lub ładowanie samochodu elektrycznego.",
  },
];

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  })),
};

const DESCRIPTION =
  "Fotowoltaika Kalisz dla domu i firmy. Dobór, montaż, magazyny energii, zgłoszenie i serwis. Bezpłatna konsultacja, oględziny i lokalne realizacje.";

export const metadata = createPageMetadata({
  title: "Fotowoltaika Kalisz - montaż dla domu i firmy",
  description: DESCRIPTION,
  path: "/kalisz/",
  imageAlt: "Instalacja fotowoltaiczna wykonana przez ALFA w okolicy Kalisza",
});

const SERVICE_SCHEMA = createServiceSchema({
  name: "Fotowoltaika Kalisz - montaż i serwis instalacji PV",
  description: DESCRIPTION,
  path: "/kalisz/",
});

export default function KaliszPage() {
  return (
    <main className={styles.page}>
      <JsonLd data={SERVICE_SCHEMA} />
      <JsonLd data={FAQ_SCHEMA} />

      <section className={styles.hero}>
        <div className={styles.heroImage} aria-hidden="true">
          <Image
            src={withBasePath("/images/home/hero.webp")}
            alt=""
            width={2560}
            height={1067}
            loading="eager"
            fetchPriority="high"
            unoptimized
          />
        </div>
        <div className={styles.heroShade} aria-hidden="true" />
        <div className={`container ${styles.heroContent}`}>
          <Copy variant="flicker" animateOnScroll={false} delay={0.2}>
            <p className={`mono ${styles.eyebrow}`}>
              ALFA Rafał Morańda · lokalny wykonawca
            </p>
          </Copy>
          <Copy animateOnScroll={false} delay={0.4}>
            <h1>Fotowoltaika Kalisz - montaż dla domu i firmy</h1>
          </Copy>
          <Copy animateOnScroll={false} delay={0.65}>
            <p className={styles.lead}>
              Dobieramy, montujemy i serwisujemy instalacje fotowoltaiczne w
              Kaliszu i okolicy. Wykonujemy systemy PV na dachach i na gruncie,
              również z magazynem energii. Po montażu przygotowujemy zgłoszenie
              mikroinstalacji do operatora.
            </p>
          </Copy>
          <Copy animateOnScroll={false} delay={0.8}>
            <ul className={styles.benefits}>
              <li>Bezpłatna konsultacja, oględziny i wycena</li>
              <li>Własna ekipa montażowa i serwisowa</li>
              <li>Realizacje fotowoltaiczne wykonane w Kaliszu</li>
            </ul>
          </Copy>
          <Copy animateOnScroll={false} delay={1}>
            <div className={styles.actions}>
              <Link className={styles.primaryAction} href="/kontakt">
                Umów bezpłatną konsultację
              </Link>
              <a className={styles.phoneAction} href="tel:+48600306425">
                Zadzwoń: +48 600 306 425
              </a>
            </div>
          </Copy>
        </div>
      </section>

      <KaliszLocalIntro />

      <section
        id="zakres-uslug-kalisz"
        className={styles.components}
        aria-label="Zakres usług fotowoltaicznych w Kaliszu"
      >
        <div className={`container ${styles.scopeInner}`}>
          <p className={`mono ${styles.sectionLabel}`}>Zakres usług</p>
          <Copy>
            <div className={styles.scopeRows}>
              {PHOTOVOLTAICS_SCOPE.map(({ number, description }, index) => {
                const isRight = index % 2 === 0;

                return (
                  <div
                    className={`${styles.scopeRow} ${
                      isRight ? styles.scopeRowRight : styles.scopeRowLeft
                    }`}
                    key={number}
                  >
                    <span className={styles.scopeNumber} aria-hidden="true">
                      {number}
                    </span>
                    <p
                      className={`${styles.scopeStatement} ${
                        isRight
                          ? styles.scopeStatementRight
                          : styles.scopeStatementLeft
                      }`}
                    >
                      {description}
                    </p>
                  </div>
                );
              })}
            </div>
          </Copy>
        </div>
      </section>

      <section className={styles.process}>
        <div className={`container ${styles.sectionContent}`}>
          <Copy variant="flicker">
            <p className={`mono ${styles.sectionLabel}`}>Od rozmowy do uruchomienia</p>
          </Copy>
          <Copy>
            <h2>Jak wygląda montaż fotowoltaiki w Kaliszu?</h2>
          </Copy>
          <div className={styles.steps}>
            {PROCESS.map(({ number, title, description }) => (
              <article className={styles.step} key={number}>
                <span className={`mono ${styles.cardNumber}`}>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.projects}>
        <div className={`container ${styles.sectionContent}`}>
          <Copy variant="flicker">
            <p className={`mono ${styles.sectionLabel}`}>Realizacje z Kalisza</p>
          </Copy>
          <Copy>
            <h2>Instalacje fotowoltaiczne wykonane w Kaliszu</h2>
          </Copy>
          <p className={styles.projectsIntro}>
            Tutaj pokazujemy instalacje dachowe i gruntowe wykonane w Kaliszu,
            w tym zestawy z magazynami energii. Kliknij kartę, aby zobaczyć
            zdjęcia i zastosowane urządzenia.
          </p>
          <div className={styles.projectGrid}>
            {KALISZ_INSTALLATIONS.map((installation) => (
              <InstallationCard
                installation={installation}
                key={installation.slug}
              />
            ))}
          </div>
        </div>
      </section>

      <section className={styles.faq}>
        <div className={`container ${styles.faqGrid}`}>
          <div>
            <Copy variant="flicker">
              <p className={`mono ${styles.sectionLabel}`}>FAQ</p>
            </Copy>
            <Copy>
              <h2>Najczęstsze pytania o fotowoltaikę w Kaliszu</h2>
            </Copy>
          </div>
          <div className={styles.questions}>
            {FAQ.map(({ question, answer }) => (
              <details key={question}>
                <Copy>
                  <summary>{question}</summary>
                </Copy>
                <Copy>
                  <p>{answer}</p>
                </Copy>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.finalCta}>
        <div className={`container ${styles.finalCtaContent}`}>
          <div className={styles.finalCtaCopy}>
            <Copy variant="flicker">
              <p className={`mono ${styles.eyebrow}`}>Kalisz i okolice</p>
            </Copy>
            <Copy>
              <h2>Porozmawiajmy o fotowoltaice dla Twojego domu lub firmy.</h2>
            </Copy>
            <Copy>
              <p>
                Napisz, gdzie planujesz montaż i ile prądu zużywa budynek. Jeśli
                interesuje Cię magazyn energii, pompa ciepła albo rozbudowa
                istniejącej instalacji, dodaj tę informację w wiadomości.
                Konsultacja, oględziny i wycena są bezpłatne.
              </p>
            </Copy>
          </div>
          <Copy>
            <div className={styles.finalCtaActions}>
              <Link className={styles.primaryAction} href="/kontakt">
                Umów bezpłatną konsultację
              </Link>
              <a className={styles.phoneAction} href="tel:+48600306425">
                +48 600 306 425
              </a>
            </div>
          </Copy>
        </div>
      </section>
    </main>
  );
}
