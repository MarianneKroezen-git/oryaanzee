"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ChevronDown, ChevronUp } from "lucide-react";

function CollapsibleDutchText({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: string;
}) {
  const t = useTranslations("policies");
  const [open, setOpen] = useState(false);

  if (locale === "nl") return <>{children}</>;

  return (
    <div className="mt-8">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 text-sm text-[#b8956b] hover:text-[#a07d5a] transition-colors font-medium"
      >
        {open ? (
          <>
            <ChevronUp className="h-4 w-4" />
            {t("hideOriginal")}
          </>
        ) : (
          <>
            <ChevronDown className="h-4 w-4" />
            {t("showOriginal")}
          </>
        )}
      </button>
      {open && <div className="mt-4 border-t pt-4">{children}</div>}
    </div>
  );
}

function SummaryBlock({ locale }: { locale: string }) {
  const t = useTranslations("policies");

  if (locale === "nl") return null;

  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-8">
      <p className="text-sm text-amber-800 font-medium">
        {t("disclaimer")}
      </p>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-16">
      <h2 className="text-2xl font-light text-gray-800 mb-6 pb-3 border-b border-gray-200">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Article({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-8">
      <h3 className="text-lg font-medium text-gray-700 mb-3">{title}</h3>
      <div className="text-gray-600 leading-relaxed space-y-2">{children}</div>
    </div>
  );
}

export function PoliciesContent({ locale }: { locale: string }) {
  const t = useTranslations("policies");

  return (
    <div>
      <SummaryBlock locale={locale} />

      {/* Annuleringsbeleid */}
      <Section title={t("cancellation")}>
        {locale !== "nl" && (
          <div className="bg-[#f9f7f4] rounded-xl p-6 mb-6">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-3">
              {t("summary")}
            </h3>
            <p className="text-gray-700 leading-relaxed">
              {t("cancellationSummary")}
            </p>
          </div>
        )}
        <CollapsibleDutchText locale={locale}>
          <CancellationPolicyNL />
        </CollapsibleDutchText>
      </Section>

      {/* COVID-19 */}
      <Section title={t("covid")}>
        {locale !== "nl" && (
          <div className="bg-[#f9f7f4] rounded-xl p-6 mb-6">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-3">
              {t("summary")}
            </h3>
            <p className="text-gray-700 leading-relaxed">
              {t("covidSummary")}
            </p>
          </div>
        )}
        <CollapsibleDutchText locale={locale}>
          <CovidPolicyNL />
        </CollapsibleDutchText>
      </Section>

      {/* RECRON-voorwaarden */}
      <Section title={t("recron")}>
        <p className="text-gray-600 leading-relaxed mb-8 italic">
          {t("recronIntro")}
        </p>
        {locale !== "nl" && (
          <div className="bg-[#f9f7f4] rounded-xl p-6 mb-6">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-3">
              {t("summary")}
            </h3>
            <p className="text-gray-700 leading-relaxed">
              {t("recronSummary")}
            </p>
          </div>
        )}
        <CollapsibleDutchText locale={locale}>
          <RecronConditionsNL />
        </CollapsibleDutchText>
      </Section>
    </div>
  );
}

function CancellationPolicyNL() {
  return (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <p className="italic text-sm text-gray-500">
        RECRON Algemene voorwaarden vakantiewoning:
      </p>
      <Article title="Artikel 6: Annulering">
        <p>
          1. Bij annulering betaalt de recreant een vergoeding aan de
          ondernemer. Deze bedraagt:
        </p>
        <ul className="list-disc pl-6 space-y-1 mt-2">
          <li>
            Bij annulering meer dan drie maanden voor de ingangsdatum, 15% van
            de overeengekomen prijs.
          </li>
          <li>
            Bij annulering binnen drie tot twee maanden voor de ingangsdatum,
            50% van de overeengekomen prijs.
          </li>
          <li>
            Bij annulering binnen twee tot één maand voor de ingangsdatum, 75%
            van de overeengekomen prijs.
          </li>
          <li>
            Bij annulering binnen één maand voor de ingangsdatum, 90% van de
            overeengekomen prijs.
          </li>
          <li>
            Bij annulering op de dag van de ingangsdatum, 100% van de
            overeengekomen prijs.
          </li>
        </ul>
        <p className="mt-3">
          2. De vergoeding zal naar evenredigheid worden gerestitueerd, na
          aftrek van administratiekosten, indien de plaats door een derde op
          voordracht van de recreant en met schriftelijke instemming van de
          ondernemer, wordt gereserveerd voor dezelfde periode of een gedeelte
          daarvan.
        </p>
      </Article>
    </div>
  );
}

function CovidPolicyNL() {
  return (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <p>
        Hoewel we momenteel niet meer te maken hebben met de situatie rondom het
        coronavirus zoals in het verleden, begrijpen we dat onzekerheden kunnen
        blijven bestaan.
      </p>
      <p>
        We hopen natuurlijk dat we al onze gasten zonder beperkingen kunnen
        verwelkomen. We blijven echter voorbereid op mogelijke toekomstige
        situaties vergelijkbaar met COVID-19 en willen duidelijkheid bieden met
        betrekking tot ons annuleringsbeleid voor reserveringen:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          Het blijft de verantwoordelijkheid van onze gasten om zelf een reis- en
          annuleringsverzekering af te sluiten.
        </li>
        <li>
          Betaling dient te geschieden zoals aangegeven in de
          huurovereenkomst.
        </li>
        <li>
          Als er een situatie zoals corona of vergelijkbaar optreedt en de
          overheid maatregelen neemt die het verblijf in Egmond, waar Ory aan Zee
          is gevestigd, beperken of verbieden, nemen wij contact met u op. We
          bieden u dan de mogelijkheid om uw verblijf kosteloos te verplaatsen
          naar een later moment.
        </li>
        <li>
          Als u wel kunt reizen, maar liever niet wilt komen vanwege
          persoonlijke redenen zoals angst, begrijpen we dat. In dit geval gelden
          in principe de annuleringsvoorwaarden die u heeft ontvangen bij uw
          reservering.
        </li>
        <li>
          Als u (corona-gerelateerde) symptomen ervaart en niet kunt reizen,
          verzoeken we u dringend om uw reis schriftelijk bij ons te annuleren en
          eventueel contact op te nemen met uw reis- en/of
          annuleringsverzekering. U ontvangt van Ory aan Zee een
          annuleringsfactuur die u kunt indienen bij uw verzekering. De reguliere
          annuleringsvoorwaarden zijn van toepassing.
        </li>
      </ul>
      <h4 className="font-medium text-gray-700 mt-6">
        Ontwikkelingen met betrekking tot soortgelijke situaties
      </h4>
      <p>
        We verwijzen onze gasten naar de website van het RIVM (www.rivm.nl) voor
        actuele informatie over eventuele nieuwe ontwikkelingen en richtlijnen in
        Nederland.
      </p>
      <p>
        We willen onze gasten geruststellen dat we er alles aan zullen doen om
        een veilig en comfortabel verblijf te bieden, ongeacht de
        omstandigheden. We hopen dat we u binnenkort kunnen verwelkomen voor een
        zorgeloos verblijf aan de prachtige kust van Egmond.
      </p>
    </div>
  );
}

function RecronConditionsNL() {
  return (
    <div>
      <Article title="Artikel 1: Definities">
        <p>In deze voorwaarden wordt verstaan onder:</p>
        <ol className="list-[lower-alpha] pl-6 space-y-1 mt-2">
          <li>
            <strong>vakantieverblijf:</strong> tent, vouwkampeerwagen,
            kampeerauto, (sta)caravan, bungalow, zomerhuisje, trekkershut en
            dergelijke;
          </li>
          <li>
            <strong>ondernemer:</strong> het bedrijf, de instelling of vereniging
            die het vakantieverblijf aan de recreant ter beschikking stelt;
          </li>
          <li>
            <strong>recreant:</strong> degene die met de ondernemer de
            overeenkomst inzake het vakantieverblijf aangaat;
          </li>
          <li>
            <strong>mederecreant:</strong> de mede op de overeenkomst aangegeven
            perso(o)n(en);
          </li>
          <li>
            <strong>derde:</strong> iedere andere persoon, niet zijnde de
            recreant en/of zijn mederecreant(en);
          </li>
          <li>
            <strong>overeengekomen prijs:</strong> de vergoeding die betaald
            wordt voor het gebruik van het vakantieverblijf; hierbij dient aan de
            hand van een prijslijst vermeld te worden wat niet in de prijs
            inbegrepen is;
          </li>
          <li>
            <strong>kosten:</strong> alle kosten voor de ondernemer die
            samenhangen met de uitoefening van het recreatiebedrijf;
          </li>
          <li>
            <strong>informatie:</strong> schriftelijke/elektronische gegevens
            over het gebruik van het vakantieverblijf, de voorzieningen en de
            regels omtrent het verblijf;
          </li>
          <li>
            <strong>geschillencommissie:</strong> Geschillencommissie Recreatie
            te &apos;s-Gravenhage, samengesteld door ANWB/Consumentenbond/
            RECRON;
          </li>
          <li>
            <strong>annulering:</strong> de schriftelijke beëindiging door de
            recreant van de overeenkomst, vóór de ingangsdatum van het verblijf.
          </li>
          <li>
            <strong>een geschil:</strong> als een bij de ondernemer ingediende
            klacht van de recreant niet naar tevredenheid van partijen is
            opgelost.
          </li>
        </ol>
      </Article>

      <Article title="Artikel 2: Inhoud overeenkomst">
        <p>
          1. De ondernemer stelt voor recreatieve doeleinden, dus niet voor
          permanente bewoning, aan de recreant ter beschikking een
          vakantieverblijf van het soort of type dat is overeengekomen, voor de
          overeengekomen periode en de overeengekomen prijs.
        </p>
        <p>
          2. De ondernemer is verplicht de schriftelijke informatie op basis
          waarvan deze overeenkomst mede wordt gesloten vooraf aan de recreant te
          verstrekken. De ondernemer maakt wijzigingen hierin steeds tijdig
          schriftelijk aan de recreant bekend.
        </p>
        <p>
          3. Indien de informatie ingrijpend afwijkt ten opzichte van de
          informatie zoals die verstrekt is bij het aangaan van de overeenkomst,
          heeft de recreant het recht de overeenkomst zonder kosten te annuleren.
        </p>
        <p>
          4. De recreant heeft de verplichting de overeenkomst en de bijbehorende
          informatie na te leven. Hij draagt er zorg voor dat mederecreant(en)
          en/of derde(n) die hem bezoeken en/of bij hem verblijven de
          overeenkomst en de bijbehorende informatie naleven.
        </p>
        <p>
          5. Indien het gestelde in de overeenkomst en/of de bijbehorende
          informatie in strijd is met de RECRON-voorwaarden gelden de
          RECRON-voorwaarden. Dit laat onverlet dat de recreant en de ondernemer
          individuele aanvullende afspraken kunnen maken waarbij ten voordele van
          de recreant van deze voorwaarden wordt afgeweken.
        </p>
      </Article>

      <Article title="Artikel 3: Duur en afloop van de overeenkomst">
        <p>
          De overeenkomst eindigt van rechtswege na het verstrijken van de
          overeengekomen periode, zonder dat daartoe opzegging is vereist.
        </p>
      </Article>

      <Article title="Artikel 4: Prijs en prijswijziging">
        <p>
          1. De prijs wordt overeengekomen op basis van de op dat moment geldende
          tarieven, welke door de ondernemer zijn vastgesteld.
        </p>
        <p>
          2. Indien na vaststelling van de overeengekomen prijs, door een
          lastenverzwaring aan de zijde van de ondernemer, extra kosten ontstaan
          als gevolg van een wijziging van lasten en/of heffingen, die direct op
          het vakantieverblijf of de recreant betrekking hebben, kunnen deze aan
          de recreant worden doorberekend, ook na de afsluiting van de
          overeenkomst.
        </p>
      </Article>

      <Article title="Artikel 5: Betaling">
        <p>
          1. De recreant dient de betalingen in euro&apos;s te verrichten, tenzij
          anders is overeengekomen, met inachtneming van de afgesproken
          termijnen.
        </p>
        <p>
          2. Indien de recreant, ondanks voorafgaande schriftelijke aanmaning,
          zijn betalingsverplichting binnen een termijn van twee weken na de
          schriftelijke aanmaning niet of niet behoorlijk nakomt, heeft de
          ondernemer het recht de overeenkomst met onmiddellijke ingang op te
          zeggen, onverminderd het recht van de ondernemer op volledige betaling
          van de overeengekomen prijs.
        </p>
        <p>
          3. Indien de ondernemer op de dag van aankomst niet in het bezit is van
          het totale verschuldigde bedrag, is hij gerechtigd de recreant de
          toegang tot het vakantieverblijf te ontzeggen, onverminderd het recht
          van de ondernemer op volledige betaling van de overeengekomen prijs.
        </p>
        <p>
          4. De door de ondernemer in redelijkheid gemaakte buitengerechtelijke
          kosten, na een ingebrekestelling, komen ten laste van de recreant.
          Indien het totale bedrag niet tijdig is voldaan, zal na schriftelijke
          sommatie het wettelijk vastgestelde rentepercentage over het nog
          openstaande bedrag in rekening worden gebracht.
        </p>
      </Article>

      <Article title="Artikel 6: Annulering">
        <p>
          1. Bij annulering betaalt de recreant een vergoeding aan de ondernemer.
          Deze bedraagt:
        </p>
        <ul className="list-disc pl-6 space-y-1 mt-2">
          <li>
            bij annulering meer dan drie maanden voor de ingangsdatum, 15% van de
            overeengekomen prijs;
          </li>
          <li>
            bij annulering binnen drie tot twee maanden voor de ingangsdatum, 50%
            van de overeengekomen prijs;
          </li>
          <li>
            bij annulering binnen twee tot één maand voor de ingangsdatum, 75%
            van de overeengekomen prijs;
          </li>
          <li>
            bij annulering binnen één maand voor de ingangsdatum, 90% van de
            overeengekomen prijs;
          </li>
          <li>
            bij annulering op de dag van de ingangsdatum, 100% van de
            overeengekomen prijs.
          </li>
        </ul>
        <p className="mt-3">
          2. De vergoeding zal naar evenredigheid gerestitueerd worden, na aftrek
          van administratiekosten, indien de plaats door een derde op voordracht
          van de recreant en met schriftelijke instemming van de ondernemer, wordt
          gereserveerd voor dezelfde periode of een gedeelte daarvan.
        </p>
      </Article>

      <Article title="Artikel 7: Gebruik door derden">
        <p>
          1. Gebruik door derden van het vakantieverblijf is slechts toegestaan,
          indien de ondernemer daarvoor schriftelijke toestemming heeft gegeven.
        </p>
        <p>
          2. Aan de gegeven toestemming kunnen voorwaarden worden gesteld, welke
          alsdan tevoren schriftelijk dienen te zijn vastgelegd.
        </p>
      </Article>

      <Article title="Artikel 8: Voortijdig vertrek van de recreant">
        <p>
          De recreant is de volledige prijs voor de overeengekomen tariefperiode
          verschuldigd.
        </p>
      </Article>

      <Article title="Artikel 9: Tussentijdse beëindiging door de ondernemer en ontruiming bij een toerekenbare tekortkoming en/of onrechtmatige daad">
        <p>1. De ondernemer kan de overeenkomst met onmiddellijke ingang opzeggen:</p>
        <ol className="list-[lower-alpha] pl-6 space-y-2 mt-2">
          <li>
            Indien de recreant, mederecreant(en) en/of derde(n) de
            verplichtingen uit de overeenkomst, de bijbehorende informatie en/of
            de overheidsvoorschriften, ondanks voorafgaande schriftelijke
            waarschuwing, niet of niet behoorlijk naleeft of naleven en wel in
            zodanige mate dat, naar de maatstaven van redelijkheid en
            billijkheid, van de ondernemer niet kan worden gevergd dat de
            overeenkomst wordt voortgezet;
          </li>
          <li>
            Indien de recreant, ondanks voorafgaande schriftelijke waarschuwing,
            overlast aan de ondernemer en/of mederecreanten bezorgt, of de goede
            sfeer op, of in de directe omgeving van het terrein bederft;
          </li>
          <li>
            Indien de recreant, ondanks voorafgaande schriftelijke waarschuwing,
            door gebruik van het vakantieverblijf in strijd met de bestemming van
            het terrein handelt.
          </li>
        </ol>
        <p className="mt-3">
          2. Indien de ondernemer tussentijdse opzegging en ontruiming wenst,
          moet hij dit de recreant bij persoonlijk overhandigde brief laten
          weten. In die brief moet de recreant worden gewezen op de mogelijkheid
          het geschil voor te leggen aan de Geschillencommissie. De
          schriftelijke waarschuwing kan in dringende gevallen achterwege worden
          gelaten.
        </p>
        <p>
          3. Na opzegging dient de recreant ervoor te zorgen dat het
          vakantieverblijf is ontruimd en het terrein ten spoedigste is verlaten,
          doch uiterlijk binnen 4 uur.
        </p>
        <p>
          4. De recreant blijft in beginsel gehouden het overeengekomen tarief te
          betalen.
        </p>
      </Article>

      <Article title="Artikel 10: Wet- en regelgeving">
        <p>
          1. De ondernemer zorgt er te allen tijde voor dat het vakantieverblijf,
          zowel in- als extern, aan alle milieu- en veiligheidseisen voldoet die
          van overheidswege aan het vakantieverblijf (kunnen) worden gesteld.
        </p>
        <p>
          2. De recreant is verplicht alle op het terrein geldende
          veiligheidsvoorschriften strikt na te leven. Hij draagt er tevens zorg
          voor, dat mederecreant(en) en/of derde(n) die hem bezoeken en/of bij
          hem verblijven de op het terrein geldende veiligheidsvoorschriften
          strikt naleven.
        </p>
      </Article>

      <Article title="Artikel 11: Onderhoud en aanleg">
        <p>
          1. De ondernemer is verplicht het recreatieterrein en de centrale
          voorzieningen in een goede staat van onderhoud te houden.
        </p>
        <p>
          2. De recreant is verplicht het vakantieverblijf en de directe
          omgeving, gedurende de looptijd van de overeenkomst, in dezelfde staat
          te houden als waarin de recreant het heeft ontvangen.
        </p>
        <p>
          3. Het is de recreant, mederecreant(en) en/of derde(n) niet toegestaan
          op het terrein te graven, bomen te kappen, struiken te snoeien of enig
          andere activiteit van een dergelijke aard uit te voeren.
        </p>
      </Article>

      <Article title="Artikel 12: Aansprakelijkheid">
        <p>
          1. De wettelijke aansprakelijkheid van de ondernemer voor andere dan
          letsel- en overlijdensschade is beperkt tot een maximum van € 455.000,-
          per gebeurtenis. De ondernemer is verplicht zich hiervoor te
          verzekeren.
        </p>
        <p>
          2. De ondernemer is niet aansprakelijk voor een ongeval, diefstal of
          schade op zijn terrein, tenzij dit het gevolg is van een tekortkoming
          die aan de ondernemer is toe te rekenen.
        </p>
        <p>
          3. De ondernemer is niet aansprakelijk voor gevolgen van extreme
          weersinvloeden of andere vormen van overmacht.
        </p>
        <p>
          4. De ondernemer is aansprakelijk voor storingen in de
          nutsvoorzieningen, tenzij hij een beroep kan doen op overmacht.
        </p>
        <p>
          5. De recreant is jegens de ondernemer aansprakelijk voor schade, die
          is veroorzaakt door het doen of (na)laten van hemzelf, de
          mederecreant(en) en/of derde(n), voor zover het gaat om schade die aan
          de recreant, de mederecreant(en) en/of derde(n) kan worden
          toegerekend.
        </p>
        <p>
          6. De ondernemer verplicht zich om na melding door de recreant van
          overlast, die wordt veroorzaakt door andere recreanten, passende
          maatregelen te nemen.
        </p>
      </Article>

      <Article title="Artikel 13: Geschillenregeling">
        <p>
          1. De recreant en de ondernemer zijn gebonden aan uitspraken van de
          Geschillencommissie.
        </p>
        <p>
          2. Op alle geschillen met betrekking tot de overeenkomst is Nederlands
          recht van toepassing. Uitsluitend de Geschillencommissie dan wel een
          Nederlandse rechter is bevoegd van deze geschillen kennis te nemen.
        </p>
        <p>
          3. In geval van een geschil over de totstandkoming of de uitvoering van
          deze overeenkomst moet het geschil uiterlijk 12 maanden na de datum
          waarop de recreant de klacht bij de ondernemer indiende schriftelijk of
          in een andere door de Geschillencommissie te bepalen vorm bij deze
          aanhangig worden gemaakt. Indien de ondernemer een geschil aanhangig
          wil maken bij de Geschillencommissie, moet hij de recreant vragen zich
          binnen vijf weken uit te spreken of deze wel of niet naar de
          Geschillencommissie wil komen. De ondernemer dient daarbij aan te
          kondigen dat hij zich na het verstrijken van de voornoemde termijn vrij
          zal achten het geschil bij de rechter aanhangig te maken. Op die
          plaatsen waar de voorwaarden spreken van Geschillencommissie, kan een
          geschil aan de rechter worden voorgelegd. Indien de recreant het
          geschil aan de Geschillencommissie heeft voorgelegd, is de ondernemer
          aan deze keuze gebonden.
        </p>
        <p>
          4. Voor de behandeling van geschillen wordt verwezen naar het Reglement
          Geschillencommissie Recreatie. De Geschillencommissie is niet bevoegd
          een geschil in behandeling te nemen dat betrekking heeft op ziekte,
          letsel, dood of op de niet-betaling van een factuur waaraan geen
          materiële klacht ten grondslag ligt.
        </p>
        <p>
          5. Voor de behandeling van een geschil is een vergoeding verschuldigd.
        </p>
      </Article>

      <Article title="Artikel 14: Nakomingsgarantie">
        <p>
          1. RECRON zal de verplichtingen van een RECRON-lid tegenover de
          recreant, hem in een bindend advies opgelegd door de
          Geschillencommissie, overnemen onder de tussen RECRON en de Stichting
          Geschillencommissie voor Consumentenzaken afgesproken voorwaarden,
          indien de betreffende ondernemer deze niet binnen de daarvoor in het
          bindend advies gestelde termijn is nagekomen.
        </p>
        <p>
          2. Heeft de ondernemer het bindend advies binnen twee maanden na
          dagtekening daarvan ter toetsing aan de burgerlijke rechter voorgelegd,
          dan wordt de eventuele nakoming van het bindend advies opgeschort,
          totdat de burgerlijke rechter uitspraak heeft gedaan.
        </p>
        <p>
          3. Voor toepassing van de nakomingsgarantie is vereist, dat de recreant
          een schriftelijk beroep daarop doet bij RECRON.
        </p>
      </Article>

      <Article title="Artikel 15: Wijzigingen">
        <p>
          Wijzigingen in de RECRON-voorwaarden kunnen uitsluitend in overleg met
          de consumentenorganisaties, in deze vertegenwoordigd door de ANWB en de
          Consumentenbond, tot stand komen.
        </p>
      </Article>
    </div>
  );
}
