import Link from "next/link";
import Copy from "@/components/Copy";
import ResearchAreas from "@/components/ResearchAreas/ResearchAreas";
import SectionHeader from "@/components/SectionHeader";
import styles from "./PhotovoltaicsLocalService.module.css";

export const PHOTOVOLTAICS_FAQ = [
  {
    question: "Mam już fotowoltaikę - co przygotować przed rozbudową?",
    answer:
      "Przygotuj model falownika, obecną moc i liczbę modułów, dokumentację instalacji, jeśli ją masz, oraz informację o zużyciu energii. Ważne są też wolne miejsce na dachu lub gruncie i powód rozbudowy, np. dodatkowe urządzenia albo zakup magazynu. Pozwala to ocenić, które elementy można zachować, a które wymagają zmiany.",
  },
  {
    question: "Ile trwa montaż i kiedy może się rozpocząć?",
    answer:
      "Orientacyjny czas montażu standardowej instalacji domowej to 1-2 dni robocze. Nie jest to termin od pierwszego kontaktu do uruchomienia całego procesu: osobno ustalamy oględziny, przygotowanie oferty, dostępność urządzeń i rozpoczęcie prac. Magazyn, trudniejszy dach lub dodatkowe prace elektryczne mogą wydłużyć montaż.",
  },
  {
    question: "Co trzeba ustalić, jeśli instalacja ma działać podczas awarii sieci?",
    answer:
      "Wskaż urządzenia lub obwody, które mają pozostać zasilane. Przygotujemy konfigurację do ich mocy i oczekiwanego czasu pracy oraz wyjaśnimy ograniczenia zestawu. Sam magazyn energii nie zapewnia zasilania awaryjnego.",
  },
];

export default function PhotovoltaicsLocalService() {
  return (
    <section className={styles.localService} aria-labelledby="local-pv-title">
      <div className={`container ${styles.inner}`}>
        <header className={styles.header}>
          <Copy variant="flicker"><p className={`mono ${styles.eyebrow}`}>ALFA Rafał Morańda · Fotowoltaika</p></Copy>
          <Copy><h2 id="local-pv-title">Instalacja fotowoltaiczna dobrana do Twojego zużycia energii</h2></Copy>
          <Copy><ul className={styles.intro}>
            <li className={styles.introItem}>
              <span className={styles.introCheck} aria-hidden="true">✓</span>
              <span>Praktyka instalacyjna od 1998 roku</span>
            </li>
            <li className={styles.introItem}>
              <span className={styles.introCheck} aria-hidden="true">✓</span>
              <span>Własne, wykwalifikowane ekipy</span>
            </li>
            <li className={styles.introItem}>
              <span className={styles.introCheck} aria-hidden="true">✓</span>
              <span>Certyfikaty i uprawnienia SEP</span>
            </li>
            <li className={styles.introItem}>
              <span className={styles.introCheck} aria-hidden="true">✓</span>
              <span>Firma ALFA działa od 2005 roku</span>
            </li>
          </ul></Copy>
        </header>

        <div className={styles.detailsGrid}>
          <Copy><article className={styles.detail}>
            <p className={`mono ${styles.detailLabel}`}>01 · Dom i firma</p>
            <h3>Dobór zaczyna się od potrzeb budynku</h3>
            <p>
              W domu ważne są codzienne zużycie, pora pracy urządzeń i plany
              na kolejne lata. W firmie liczy się również profil poboru energii
              w godzinach działalności. Przy doborze uwzględniamy miejsce
              montażu, kierunek modułów, zacienienie oraz warunki instalacji
              elektrycznej. Większa moc nie zastępuje właściwego projektu.
            </p>
          </article></Copy>
          <Copy><article className={styles.detail}>
            <p className={`mono ${styles.detailLabel}`}>02 · Etapy współpracy</p>
            <h3>Od rozmowy i oględzin do montażu</h3>
            <p>
              Najpierw omawiamy potrzeby i zużycie energii. Oględziny pomagają
              ustalić warunki montażu, dobrać urządzenia i przygotować wycenę.
              Po uzgodnieniu zakresu i terminu przychodzi czas na montaż oraz
              uruchomienie. W ofercie ustalamy także zakres dokumentacji,
              formalności i przekazania informacji o obsłudze instalacji.
            </p>
          </article></Copy>
          <Copy><article className={styles.detail} id="magazyny-energii">
            <p className={`mono ${styles.detailLabel}`}>03 · Magazyny energii</p>
            <h3>Przechowaj energię do wykorzystania później</h3>
            <p>
              Magazyn pozwala wykorzystać część energii z fotowoltaiki w innym
              czasie niż jej produkcja, np. wieczorem. Pojemność dobieramy do
              zużycia i możliwości instalacji. Przy rozbudowie trzeba sprawdzić
              zgodność z falownikiem. Zasilanie podczas awarii sieci wymaga
              odpowiedniej konfiguracji - sam magazyn go nie gwarantuje.
            </p>
            <p><Link href="/kontakt">Zapytaj o dobór magazynu energii →</Link></p>
          </article></Copy>
          <Copy><article className={styles.detail}>
            <p className={`mono ${styles.detailLabel}`}>04 · Serwis</p>
            <h3>Kontakt także po uruchomieniu instalacji</h3>
            <p>
              Oferta ALFA obejmuje serwis gwarancyjny i pogwarancyjny,
              przeglądy oraz konserwację. Warunki gwarancji zależą od urządzeń
              i uzgodnionej oferty. Przy zgłoszeniu podaj model falownika,
              miejscowość i opis problemu; pomocny będzie komunikat z aplikacji.
              Zakres dalszych czynności i termin ustalamy po przyjęciu zgłoszenia.
            </p>
          </article></Copy>
          <Copy><article className={styles.detail}>
            <p className={`mono ${styles.detailLabel}`}>05 · Miejsce montażu</p>
            <h3>Na dachu czy na gruncie?</h3>
            <p>
              Wybór zależy od dostępnej powierzchni, zacienienia, konstrukcji
              i możliwości poprowadzenia przewodów. Na dachu oceniamy pokrycie
              i sposób mocowania. Przy instalacji gruntowej znaczenie mają
              także odległość od budynku oraz miejsce na konstrukcję. Oba
              warianty porównujemy dla konkretnej nieruchomości, zamiast
              zakładać jeden układ dla każdego domu.
            </p>
          </article></Copy>
          <Copy><article className={styles.detail}>
            <p className={`mono ${styles.detailLabel}`}>06 · Rozbudowa instalacji</p>
            <h3>Nowe potrzeby, istniejące urządzenia</h3>
            <p>
              Pompa ciepła, samochód elektryczny lub zmiana sposobu pracy
              firmy mogą zwiększyć zużycie prądu. Przed dołożeniem modułów
              albo magazynu sprawdzamy obecną konfigurację i możliwości
              rozbudowy. Jeśli planujesz kolejne urządzenia dopiero za jakiś
              czas, powiedz o tym przy pierwszej wycenie.
            </p>
          </article></Copy>
        </div>

      </div>

      <div className={styles.researchAreas}>
        <ResearchAreas />
      </div>
    </section>
  );
}

export function PhotovoltaicsQuoteSection() {
  return (
    <div className={`container ${styles.quoteContainer}`}>
      <section className={styles.quote} aria-labelledby="pv-quote-title">
        <div className={styles.quoteLead}>
          <Copy variant="flicker"><p className={`mono ${styles.quoteEyebrow}`}>Bezpłatna wycena instalacji PV</p></Copy>
          <Copy><h2 id="pv-quote-title">Sprawdź, jaka instalacja pasuje do Twojego budynku</h2></Copy>
        </div>

        <div className={styles.quoteContent}>
          <Copy><p className={styles.quoteIntro}>
            Na podstawie tych informacji przygotujemy zakres prac i bezpłatną
            wycenę dla Twojego budynku.
          </p></Copy>

          <Copy><p className={styles.quoteFactsLabel}>Przygotuj, jeśli możesz:</p></Copy>
          <Copy><ul className={styles.quoteFacts}>
            <li>Rachunek za prąd z rocznym zużyciem</li>
            <li>Zdjęcie dachu lub miejsca planowanego montażu</li>
            <li>Przy rozbudowie: model falownika i zdjęcie obecnej instalacji</li>
          </ul></Copy>

          <Copy><div className={styles.quoteActions}>
            <Link className={styles.quoteButton} href="/kontakt">
              Poproś o bezpłatną wycenę <span aria-hidden="true">↗</span>
            </Link>
            <a className={styles.quotePhone} href="tel:+48600306425">
              <span className={styles.quotePhoneLabel}>Wolisz porozmawiać? Zadzwoń</span>
              <span>+48 600 306 425</span>
            </a>
          </div></Copy>

          <Copy><p className={styles.quoteNote}>
            Nie masz wszystkich danych? Zacznij od tego, co już wiesz. Resztę
            ustalimy w rozmowie.
          </p></Copy>
        </div>
      </section>
    </div>
  );
}

export function PhotovoltaicsFaqSection() {
  return (
    <section
      id="faq-fotowoltaika"
      className={styles.faqSection}
      aria-labelledby="pv-faq-title"
    >
      <Copy variant="flicker"><SectionHeader bullet left="Najczęstsze pytania" right="Fotowoltaika" /></Copy>

      <div className={`container ${styles.faqInner}`}>
        <Copy><div className={styles.faqHeading}>
          <p className={`mono ${styles.eyebrow}`}>Przed wyborem instalacji</p>
          <h2 id="pv-faq-title">Pytania o fotowoltaikę i magazyny energii</h2>
        </div></Copy>

        <div className={styles.faqList}>
          {PHOTOVOLTAICS_FAQ.map(({ question, answer }, index) => (
            <details key={question} className={styles.faqItem}>
              <summary>
                <span className={`mono ${styles.faqIndex}`}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Copy><span className={styles.question}>{question}</span></Copy>
                <span className={styles.plus} aria-hidden="true" />
              </summary>
              <p className={styles.answer}>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
