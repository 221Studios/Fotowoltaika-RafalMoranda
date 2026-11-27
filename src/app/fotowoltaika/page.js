import PageHeader from "@/components/PageHeader";
import ResearchOutcomes from "@/components/ResearchOutcomes";
import PhotovoltaicsLocalService, {
  PHOTOVOLTAICS_FAQ,
  PhotovoltaicsFaqSection,
  PhotovoltaicsQuoteSection,
} from "@/components/PhotovoltaicsLocalService/PhotovoltaicsLocalService";
import JsonLd from "@/components/JsonLd";
import { createPageMetadata, createServiceSchema } from "@/lib/site";

const DESCRIPTION =
  "Fotowoltaika dla domu i firmy: dobór instalacji PV, montaż, uruchomienie i serwis. Sprawdź magazyny energii i poproś o wycenę rozwiązania.";

export const metadata = createPageMetadata({
  title: "Fotowoltaika - montaż i serwis dla domu i firmy",
  description: DESCRIPTION,
  path: "/fotowoltaika/",
  image: "/images/research/banner.webp",
  imageAlt: "Panele fotowoltaiczne montowane przez firmę ALFA",
});

const SERVICE_SCHEMA = createServiceSchema({
  name: "Montaż i serwis instalacji fotowoltaicznych",
  description: DESCRIPTION,
  path: "/fotowoltaika/",
});

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: PHOTOVOLTAICS_FAQ.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export default function PhotovoltaicsPage() {
  return (
    <>
      <JsonLd data={SERVICE_SCHEMA} />
      <JsonLd data={FAQ_SCHEMA} />
      <PageHeader
        title="Fotowoltaika dla domu i firmy"
        subtitle="Dobór, montaż i serwis"
        description="Projektujemy instalacje PV dla domów i firm. Dobieramy moduły, falownik i magazyn energii do zużycia oraz warunków budynku."
        icon="SunIcon"
        theme="photovoltaics"
      />

      <PhotovoltaicsLocalService />

      <section className="container pv-guidance" id="dotacje-przylaczenia" aria-labelledby="pv-guidance-title">
        <p className="mono">Praktyczny przewodnik · aktualizacja 2 listopada 2026</p>
        <h2 id="pv-guidance-title">Dotacje i zgłoszenia instalacji</h2>
        <p>
          Dostępność wsparcia zależy od rodzaju urządzeń, dat inwestycji i
          warunków naboru. Przed zakupem sprawdź aktualny regulamin oraz
          kwalifikowalność kosztów w instytucji prowadzącej program.
        </p>
        <div className="pv-guidance-grid">
          <article>
            <h3>Przydomowe Magazyny Energii 2</h3>
            <p>
              Według informacji NFOŚiGW nabór trwa od 20 października 2026 r.
              do 1 października 2027 r. lub do wyczerpania budżetu. Program
              dotyczy prosumentów z przyłączoną mikroinstalacją OZE i obejmuje
              magazyny energii, magazyny ciepła oraz określone falowniki. Łączny
              limit wsparcia wynosi do 19 000 zł na PPE; kwota zależy od rodzaju
              kosztów i spełnienia wymagań programu.
            </p>
            <ul>
              <li>Magazyn energii: minimum 10 kWh i pojemność co najmniej 2 kWh na 1 kWp instalacji PV.</li>
              <li>Dotacja do magazynu: do 30% kosztów kwalifikowanych, z limitem zależnym m.in. od sposobu rozliczania energii.</li>
              <li>Dodatkowe wsparcie na określone urządzenia może podnieść łączny limit do 19 000 zł na PPE.</li>
            </ul>
            <a href="https://przydomowemagazyny.gov.pl/o-programie/" target="_blank" rel="noreferrer">
              Zasady programu i wniosek NFOŚiGW <span aria-hidden="true">↗</span>
            </a>
          </article>
          <article>
            <h3>Co wpływa na opłacalność fotowoltaiki?</h3>
            <p>
              Znaczenie mają profil zużycia energii, moc instalacji, koszt
              urządzeń i montażu oraz sposób wykorzystania wyprodukowanego prądu.
              Przed wyborem porównaj oferty o tym samym zakresie i sprawdź
              warunki rozliczania energii. Wynik zależy od danych budynku
              i aktualnych zasad, dlatego warto ocenić je dla konkretnej instalacji.
            </p>
          </article>
          <article>
            <h3>Zgłoszenie do operatora sieci</h3>
            <p>
              Właściwego operatora ustala się dla adresu instalacji, na przykład
              na podstawie rachunku za energię. W sieci Energa-Operator tryb
              zgłoszeniowy dotyczy mikroinstalacji, której moc nie przekracza
              mocy przyłączeniowej obiektu. W pozostałych przypadkach sprawdź
              wymagany wniosek i aktualne dokumenty operatora.
            </p>
            <a href="https://energa-operator.pl/przylaczenie-do-sieci/przylaczanie-wytworcy-energii/mikroinstalacja" target="_blank" rel="noreferrer">
              Proces przyłączenia mikroinstalacji - Energa-Operator <span aria-hidden="true">↗</span>
            </a>
          </article>
        </div>
        <p className="pv-guidance-note">
          Informacje mają charakter orientacyjny. Ostateczne warunki potwierdza
          instytucja prowadząca program lub operator właściwy dla punktu poboru.
        </p>
      </section>

      <PhotovoltaicsQuoteSection />
      <ResearchOutcomes />
      <PhotovoltaicsFaqSection />

    </>
  );
}
