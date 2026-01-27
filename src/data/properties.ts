export interface LocalProperty {
  id: string;
  slug: string;
  reflexHolidayId: number; // Reflex Holiday ObjectID for API calls
  name: {
    nl: string;
    de: string;
    en: string;
  };
  headline: {
    nl: string;
    de: string;
    en: string;
  };
  description: {
    nl: string;
    de: string;
    en: string;
  };
  location: {
    nl: string;
    de: string;
    en: string;
  };
  address: string;
  guests: number;
  maxAdults?: number;
  bedrooms: number;
  bathrooms: number;
  petsAllowed: boolean;
  pricePerNight: number;
  pricePerNightMax: number;
  mainImage: string;
  gallery: string[];
  perfectFor: {
    nl: string[];
    de: string[];
    en: string[];
  };
  highlights: {
    nl: string[];
    de: string[];
    en: string[];
  };
  amenities: {
    nl: string;
    de: string;
    en: string;
  }[];
  pricing: {
    cleaningFee: number;
    linenPerPerson: number;
    touristTaxPerPersonPerNight: number;
  };
}

export const properties: LocalProperty[] = [
  {
    id: "beach-house",
    slug: "beach-house",
    reflexHolidayId: 10923,
    name: {
      nl: "Beach House",
      de: "Beach House",
      en: "Beach House",
    },
    headline: {
      nl: "De ultieme strandvilla met kookeiland en eigen laadpaal",
      de: "Die ultimative Strandvilla mit Kochinsel und eigener Ladestation",
      en: "The ultimate beach villa with kitchen island and private EV charger",
    },
    description: {
      nl: "Het vlaggenschip van Ory aan Zee. Deze luxe strandvilla combineert ruimte, design en culinair genieten op 50 meter van zee. Met een grote leefkeuken voorzien van Bora fornuis, Jura koffiemachine en wijnklimaatkast, is dit de perfecte plek voor families die van koken en samenzijn houden. De sfeervolle houthaard, 4 slaapkamers met Neptune matrassen en badkamers en-suite maken uw verblijf compleet.",
      de: "Das Flaggschiff von Ory aan Zee. Diese luxuriöse Strandvilla kombiniert Raum, Design und kulinarischen Genuss, nur 50 Meter vom Meer entfernt. Mit einer großen Wohnküche mit Bora-Herd, Jura-Kaffeemaschine und Weinklimaschrank ist dies der perfekte Ort für Familien, die gerne kochen und zusammen sind. Der gemütliche Holzofen, 4 Schlafzimmer mit Neptune-Matratzen und Badezimmer en-suite machen Ihren Aufenthalt komplett.",
      en: "The flagship of Ory aan Zee. This luxury beach villa combines space, design and culinary enjoyment just 50 meters from the sea. With a large living kitchen featuring a Bora stove, Jura coffee machine and wine climate cabinet, this is the perfect place for families who love cooking and togetherness. The atmospheric wood-burning fireplace, 4 bedrooms with Neptune mattresses and en-suite bathrooms complete your stay.",
    },
    location: {
      nl: "Boulevard Zuid, Egmond aan Zee - 50m van strand",
      de: "Boulevard Zuid, Egmond aan Zee - 50m vom Strand",
      en: "Boulevard Zuid, Egmond aan Zee - 50m from beach",
    },
    address: "Boulevard Zuid 12, Egmond aan Zee",
    guests: 8,
    bedrooms: 4,
    bathrooms: 4,
    petsAllowed: false,
    pricePerNight: 200,
    pricePerNightMax: 300,
    mainImage: "/images/properties/beach-house/Beach-House-Beach-Cottage.jpg",
    gallery: [
      "/images/properties/beach-house/Beach-House-Beach-Cottage.jpg",
      "/images/properties/beach-house/Beach House terrasvoor.jpg",
      "/images/properties/beach-house/Beach House toegang deur.jpg",
      "/images/properties/beach-house/Beach House zithoek tv.jpg",
      "/images/properties/beach-house/Beach House haard.jpg",
      "/images/properties/beach-house/Beach House eettafel tafel buiten.jpg",
      "/images/properties/beach-house/Beach House hoge tafel.jpg",
      "/images/properties/beach-house/Beach House keuken.jpg",
      "/images/properties/beach-house/Beach House keuken details.jpg",
      "/images/properties/beach-house/Beach House bora .jpg",
      "/images/properties/beach-house/Beach House ontbijt maken.jpg",
      "/images/properties/beach-house/Beach House picknick rond.jpg",
      "/images/properties/beach-house/Beach House slaapkamer.jpg",
      "/images/properties/beach-house/Beach House slaapk.jpg",
      "/images/properties/beach-house/Beach House badkamer 1e.jpg",
      "/images/properties/beach-house/Beach House badkamerli.jpg",
      "/images/properties/beach-house/Beach House badkamer wastafel.jpg",
      "/images/properties/beach-house/Beach House wastafel 2e.jpg",
    ],
    perfectFor: {
      nl: ["Grote gezinnen", "Kookliefhebbers", "Strandvakantie", "Luxe verblijf"],
      de: ["Große Familien", "Kochliebhaber", "Strandurlaub", "Luxusaufenthalt"],
      en: ["Large families", "Cooking enthusiasts", "Beach vacation", "Luxury stay"],
    },
    highlights: {
      nl: [
        "50 meter van het strand",
        "Privé laadpaal voor elektrische auto",
        "Parkeren voor 3 auto's (2 eigen terrein + 1 gratis kaart)",
        "Sfeervolle houthaard (hout inclusief)",
        "Bora inductie fornuis met afzuiging",
        "Jura koffiemachine met verse bonen",
        "Quooker kokend water kraan",
        "Wijnklimaatkast",
        "Design interieur: Gubi stoelen, Muuto verlichting, Iittala servies",
        "4 slaapkamers met Neptune matrassen",
        "Badkamers en-suite",
        "Harman Kardon speaker",
        "Gratis babybed, kinderstoel en speelgoed",
      ],
      de: [
        "50 Meter vom Strand",
        "Private Ladestation für Elektroauto",
        "Parken für 3 Autos (2 auf eigenem Gelände + 1 Gratiskarte)",
        "Gemütlicher Holzofen (Holz inklusive)",
        "Bora Induktionsherd mit Dunstabzug",
        "Jura Kaffeemaschine mit frischen Bohnen",
        "Quooker Kochendwasserhahn",
        "Weinklimaschrank",
        "Design-Interieur: Gubi Stühle, Muuto Beleuchtung, Iittala Geschirr",
        "4 Schlafzimmer mit Neptune Matratzen",
        "Badezimmer en-suite",
        "Harman Kardon Lautsprecher",
        "Kostenloses Babybett, Hochstuhl und Spielzeug",
      ],
      en: [
        "50 meters from the beach",
        "Private EV charging station",
        "Parking for 3 cars (2 on-site + 1 free permit)",
        "Cozy wood-burning fireplace (wood included)",
        "Bora induction stove with extraction",
        "Jura coffee machine with fresh beans",
        "Quooker boiling water tap",
        "Wine climate cabinet",
        "Design interior: Gubi chairs, Muuto lighting, Iittala tableware",
        "4 bedrooms with Neptune mattresses",
        "En-suite bathrooms",
        "Harman Kardon speaker",
        "Free baby bed, high chair and toys",
      ],
    },
    amenities: [
      { nl: "WiFi", de: "WLAN", en: "WiFi" },
      { nl: "Houthaard", de: "Holzofen", en: "Wood fireplace" },
      { nl: "Privé laadpaal", de: "Private Ladestation", en: "Private EV charger" },
      { nl: "Vaatwasser", de: "Geschirrspüler", en: "Dishwasher" },
      { nl: "Wasmachine & droger", de: "Waschmaschine & Trockner", en: "Washer & dryer" },
      { nl: "Jura koffiemachine (bonen aanwezig)", de: "Jura Kaffeemaschine (Bohnen vorhanden)", en: "Jura coffee machine (beans provided)" },
      { nl: "Quooker", de: "Quooker", en: "Quooker" },
      { nl: "Wijnklimaatkast", de: "Weinklimaschrank", en: "Wine fridge" },
      { nl: "Weber BBQ (zelf kolen meenemen)", de: "Weber Grill (Kohle selbst mitbringen)", en: "Weber BBQ (bring your own charcoal)" },
      { nl: "Smart TV", de: "Smart TV", en: "Smart TV" },
      { nl: "Harman Kardon speaker", de: "Harman Kardon Lautsprecher", en: "Harman Kardon speaker" },
      { nl: "Parkeren (3 auto's)", de: "Parken (3 Autos)", en: "Parking (3 cars)" },
      { nl: "Babybed & kinderstoel", de: "Babybett & Hochstuhl", en: "Baby bed & high chair" },
      { nl: "Speelgoed (Lego, Kapla, Uno, Rummikub)", de: "Spielzeug (Lego, Kapla, Uno, Rummikub)", en: "Toys (Lego, Kapla, Uno, Rummikub)" },
      { nl: "Parasol & tuinkussens", de: "Sonnenschirm & Gartenkissen", en: "Parasol & garden cushions" },
      { nl: "Neptune matrassen", de: "Neptune Matratzen", en: "Neptune mattresses" },
    ],
    pricing: {
      cleaningFee: 150,
      linenPerPerson: 12.5,
      touristTaxPerPersonPerNight: 2.3,
    },
  },
  {
    id: "beach-cottage",
    slug: "beach-cottage",
    reflexHolidayId: 10927,
    name: {
      nl: "Beach Cottage",
      de: "Beach Cottage",
      en: "Beach Cottage",
    },
    headline: {
      nl: "Modern & intiem genieten direct aan de boulevard",
      de: "Modern & intim genießen direkt am Boulevard",
      en: "Modern & intimate enjoyment right on the boulevard",
    },
    description: {
      nl: "De perfecte 'hideaway' voor koppels of een klein gezin. Dit compact maar zeer luxe afgewerkte huisje ligt direct aan de boulevard, op slechts 50 meter van het strand. Geniet van de moderne gashaard, het privéterras op het zuiden en alle gemakken die u van Ory aan Zee mag verwachten. De 2 slaapkamers met Neptune matrassen garanderen een perfecte nachtrust.",
      de: "Der perfekte 'Hideaway' für Paare oder eine kleine Familie. Dieses kompakte, aber sehr luxuriös ausgestattete Haus liegt direkt am Boulevard, nur 50 Meter vom Strand entfernt. Genießen Sie den modernen Gaskamin, die private Südterrasse und alle Annehmlichkeiten, die Sie von Ory aan Zee erwarten können. Die 2 Schlafzimmer mit Neptune-Matratzen garantieren eine perfekte Nachtruhe.",
      en: "The perfect hideaway for couples or a small family. This compact but very luxuriously finished house is located right on the boulevard, just 50 meters from the beach. Enjoy the modern gas fireplace, the private south-facing terrace and all the amenities you can expect from Ory aan Zee. The 2 bedrooms with Neptune mattresses guarantee a perfect night's sleep.",
    },
    location: {
      nl: "Boulevard Zuid, Egmond aan Zee - 50m van strand",
      de: "Boulevard Zuid, Egmond aan Zee - 50m vom Strand",
      en: "Boulevard Zuid, Egmond aan Zee - 50m from beach",
    },
    address: "Boulevard Zuid 12, Egmond aan Zee",
    guests: 4,
    maxAdults: 2,
    bedrooms: 2,
    bathrooms: 1,
    petsAllowed: false,
    pricePerNight: 140,
    pricePerNightMax: 200,
    mainImage: "/images/properties/beach-cottage/Beach Cottage voorkant terras kopie.jpg",
    gallery: [
      "/images/properties/beach-cottage/Beach Cottage voorkant terras kopie.jpg",
      "/images/properties/beach-cottage/Beach Cottage strandopgang.jpg",
      "/images/properties/beach-cottage/Beach Cottage openslaande deuren.jpg",
      "/images/properties/beach-cottage/Beach Cottage woonkamer.jpg",
      "/images/properties/beach-cottage/Beach Cottage woonkamer met eettafel bank.jpg",
      "/images/properties/beach-cottage/Beach Cottage bank tv kachel.jpg",
      "/images/properties/beach-cottage/Beach Cottage haard.jpg",
      "/images/properties/beach-cottage/Beach Cottage bank borrel.jpg",
      "/images/properties/beach-cottage/Beach Cottage tafel triptrap.jpg",
      "/images/properties/beach-cottage/Beach Cottage keuken.jpg",
      "/images/properties/beach-cottage/Beach Cottage trap kast keuken.jpg",
      "/images/properties/beach-cottage/Beach Cottage kast hoek bank.jpg",
      "/images/properties/beach-cottage/Beach Cottage kast detail vaas.jpg",
      "/images/properties/beach-cottage/Beach Cottage kastje trap.jpg",
      "/images/properties/beach-cottage/Beach Cottage spelletjes.jpg",
      "/images/properties/beach-cottage/Beach Cottage webbing.jpg",
      "/images/properties/beach-cottage/Beach Cottage ouderslaapkamer.jpg",
      "/images/properties/beach-cottage/Beach Cottage bed detail.jpg",
      "/images/properties/beach-cottage/Beach Cottage bed koffie.jpg",
      "/images/properties/beach-cottage/Beach Cottage bed tijdschrift.jpg",
      "/images/properties/beach-cottage/Beach Cottage kinderkamer 3.jpg",
      "/images/properties/beach-cottage/Beach Cottage Badkamer.jpg",
      "/images/properties/beach-cottage/Pluimen.jpg",
    ],
    perfectFor: {
      nl: ["Koppels", "Klein gezin", "Romantisch uitje", "Strandvakantie"],
      de: ["Paare", "Kleine Familie", "Romantischer Ausflug", "Strandurlaub"],
      en: ["Couples", "Small family", "Romantic getaway", "Beach vacation"],
    },
    highlights: {
      nl: [
        "50 meter van het strand",
        "Privéterras op het zuiden",
        "Moderne gashaard",
        "Parkeren voor 2 auto's (1 eigen terrein + 1 gratis kaart)",
        "Nespresso koffiemachine",
        "Quooker kokend water kraan",
        "Luxe inbouwapparatuur",
        "2 slaapkamers met Neptune matrassen",
        "Gedeeld gebruik wasmachine/droger",
        "Harman Kardon speaker",
        "Gratis babybed, kinderstoel en speelgoed",
      ],
      de: [
        "50 Meter vom Strand",
        "Private Südterrasse",
        "Moderner Gaskamin",
        "Parken für 2 Autos (1 auf eigenem Gelände + 1 Gratiskarte)",
        "Nespresso Kaffeemaschine",
        "Quooker Kochendwasserhahn",
        "Luxuriöse Einbaugeräte",
        "2 Schlafzimmer mit Neptune Matratzen",
        "Gemeinsame Nutzung Waschmaschine/Trockner",
        "Harman Kardon Lautsprecher",
        "Kostenloses Babybett, Hochstuhl und Spielzeug",
      ],
      en: [
        "50 meters from the beach",
        "Private south-facing terrace",
        "Modern gas fireplace",
        "Parking for 2 cars (1 on-site + 1 free permit)",
        "Nespresso coffee machine",
        "Quooker boiling water tap",
        "Luxury built-in appliances",
        "2 bedrooms with Neptune mattresses",
        "Shared use washer/dryer",
        "Harman Kardon speaker",
        "Free baby bed, high chair and toys",
      ],
    },
    amenities: [
      { nl: "WiFi", de: "WLAN", en: "WiFi" },
      { nl: "Gashaard", de: "Gaskamin", en: "Gas fireplace" },
      { nl: "Vaatwasser", de: "Geschirrspüler", en: "Dishwasher" },
      { nl: "Gedeelde wasmachine & droger", de: "Gemeinsame Waschmaschine & Trockner", en: "Shared washer & dryer" },
      { nl: "Nespresso", de: "Nespresso", en: "Nespresso" },
      { nl: "Quooker", de: "Quooker", en: "Quooker" },
      { nl: "Kleine Weber BBQ (zelf kolen meenemen)", de: "Kleiner Weber Grill (Kohle selbst mitbringen)", en: "Small Weber BBQ (bring your own charcoal)" },
      { nl: "Smart TV", de: "Smart TV", en: "Smart TV" },
      { nl: "Harman Kardon speaker", de: "Harman Kardon Lautsprecher", en: "Harman Kardon speaker" },
      { nl: "Parkeren (2 auto's)", de: "Parken (2 Autos)", en: "Parking (2 cars)" },
      { nl: "Babybed & kinderstoel", de: "Babybett & Hochstuhl", en: "Baby bed & high chair" },
      { nl: "Speelgoed (Lego, Kapla, Uno, Rummikub)", de: "Spielzeug (Lego, Kapla, Uno, Rummikub)", en: "Toys (Lego, Kapla, Uno, Rummikub)" },
      { nl: "Parasol & tuinkussens", de: "Sonnenschirm & Gartenkissen", en: "Parasol & garden cushions" },
      { nl: "Neptune matrassen", de: "Neptune Matratzen", en: "Neptune mattresses" },
    ],
    pricing: {
      cleaningFee: 70,
      linenPerPerson: 12.5,
      touristTaxPerPersonPerNight: 2.3,
    },
  },
  {
    id: "duin-lodge",
    slug: "duin-lodge",
    reflexHolidayId: 15321,
    name: {
      nl: "Duin Lodge",
      de: "Duin Lodge",
      en: "Duin Lodge",
    },
    headline: {
      nl: "Vrijstaande villa in het groen met 500m² privétuin",
      de: "Freistehende Villa im Grünen mit 500m² privatem Garten",
      en: "Detached villa in nature with 500m² private garden",
    },
    description: {
      nl: "De ultieme buitenbeleving voor wie houdt van rust en ruimte. Deze vrijstaande villa ligt in de prachtige binnenduinen van Egmond, direct naast Restaurant & Trouwlocatie Nieuw Westert. Met een enorme tuin van 500m² inclusief ligbedden, loungebank, trampoline, BBQ en vuurschaal is dit de perfecte plek voor grote gezinnen. De 4 slaapkamers en 3 badkamers zorgen voor maximaal comfort zonder ochtendspits.",
      de: "Das ultimative Outdoor-Erlebnis für Liebhaber von Ruhe und Raum. Diese freistehende Villa liegt in den wunderschönen Binnendünen von Egmond, direkt neben dem Restaurant & Hochzeitslocation Nieuw Westert. Mit einem riesigen Garten von 500m² inklusive Liegebetten, Loungesofa, Trampolin, Grill und Feuerschale ist dies der perfekte Ort für große Familien. Die 4 Schlafzimmer und 3 Badezimmer sorgen für maximalen Komfort ohne morgendlichen Andrang.",
      en: "The ultimate outdoor experience for those who love peace and space. This detached villa is located in the beautiful inner dunes of Egmond, right next to Restaurant & Wedding Venue Nieuw Westert. With a huge garden of 500m² including sun loungers, lounge sofa, trampoline, BBQ and fire pit, this is the perfect place for large families. The 4 bedrooms and 3 bathrooms ensure maximum comfort without morning rush.",
    },
    location: {
      nl: "Binnenduinen Egmond - 2km van strand (10 min fietsen)",
      de: "Binnendünen Egmond - 2km vom Strand (10 Min. Radfahren)",
      en: "Inner dunes Egmond - 2km from beach (10 min cycling)",
    },
    address: "Oude Schulpweg 20-Z, Egmond-Binnen",
    guests: 8,
    bedrooms: 4,
    bathrooms: 3,
    petsAllowed: false,
    pricePerNight: 200,
    pricePerNightMax: 300,
    mainImage: "/images/properties/duin-lodge/Duin Lodge voorkant parasol.jpg",
    gallery: [
      "/images/properties/duin-lodge/Duin Lodge voorkant parasol.jpg",
      "/images/properties/duin-lodge/Duin Lodge voorkant tafel.jpg",
      "/images/properties/duin-lodge/Duin Lodge naambord.jpg",
      "/images/properties/duin-lodge/Duin Lodge naambord doorkijk tuin.jpg",
      "/images/properties/duin-lodge/Duin Lodge tuin trampoline.jpg",
      "/images/properties/duin-lodge/Duin Lodge tuin bord bbq.jpg",
      "/images/properties/duin-lodge/Duin Lodge terras.jpg",
      "/images/properties/duin-lodge/Duin Lodge parasol zitje.jpg",
      "/images/properties/duin-lodge/Duin Lodge doorkijk achterraam.jpg",
      "/images/properties/duin-lodge/Duin Lodge doorkijk pp.jpg",
      "/images/properties/duin-lodge/Duin Lodge zitkamer.jpg",
      "/images/properties/duin-lodge/Duin Lodge pellet kachel.jpg",
      "/images/properties/duin-lodge/Duin Lodge eettafel.jpg",
      "/images/properties/duin-lodge/Duin Lodge eettafel b.jpg",
      "/images/properties/duin-lodge/DuinLodge dining table.jpg",
      "/images/properties/duin-lodge/DuinLodge bedroom.jpg",
      "/images/properties/duin-lodge/DuinLodge bathroom ensuite.jpg",
      "/images/properties/duin-lodge/DuinLodge bathroom bath.jpg",
      "/images/properties/duin-lodge/DuinLodge bathroom bath free.jpg",
      "/images/properties/duin-lodge/Duin Lodge zelf.jpg",
      "/images/properties/duin-lodge/Duin Lodge zelf1.jpg",
    ],
    perfectFor: {
      nl: ["Grote gezinnen", "Bruiloftsgasten", "Natuurliefhebbers", "Buitenleven"],
      de: ["Große Familien", "Hochzeitsgäste", "Naturliebhaber", "Outdoor-Leben"],
      en: ["Large families", "Wedding guests", "Nature lovers", "Outdoor living"],
    },
    highlights: {
      nl: [
        "500m² privétuin met ligbedden en loungebank",
        "Direct naast trouwlocatie Nieuw Westert",
        "2km van strand (10 min fietsen door de duinen, fietsverhuur met bezorging beschikbaar)",
        "Parkeren voor 3 auto's op eigen terrein",
        "Sfeervolle pelletkachel (pellets inclusief)",
        "BBQ en vuurschaal",
        "Trampoline in de tuin",
        "4 slaapkamers met Neptune matrassen",
        "3 badkamers (geen ochtendspits!)",
        "Nespresso én filterkoffie",
        "Harman Kardon speaker",
        "Gratis babybed, kinderstoel en speelgoed",
      ],
      de: [
        "500m² privater Garten mit Liegebetten und Loungesofa",
        "Direkt neben Hochzeitslocation Nieuw Westert",
        "2km vom Strand (10 Min. Radfahren durch die Dünen, Fahrradverleih mit Lieferung verfügbar)",
        "Parken für 3 Autos auf eigenem Gelände",
        "Gemütlicher Pelletofen (Pellets inklusive)",
        "Grill und Feuerschale",
        "Trampolin im Garten",
        "4 Schlafzimmer mit Neptune Matratzen",
        "3 Badezimmer (kein Morgenstau!)",
        "Nespresso und Filterkaffee",
        "Harman Kardon Lautsprecher",
        "Kostenloses Babybett, Hochstuhl und Spielzeug",
      ],
      en: [
        "500m² private garden with sun loungers and lounge sofa",
        "Right next to wedding venue Nieuw Westert",
        "2km from beach (10 min cycling through the dunes, bike rental with delivery available)",
        "Parking for 3 cars on-site",
        "Cozy pellet stove (pellets included)",
        "BBQ and fire pit",
        "Trampoline in the garden",
        "4 bedrooms with Neptune mattresses",
        "3 bathrooms (no morning rush!)",
        "Nespresso and filter coffee",
        "Harman Kardon speaker",
        "Free baby bed, high chair and toys",
      ],
    },
    amenities: [
      { nl: "WiFi", de: "WLAN", en: "WiFi" },
      { nl: "Pelletkachel", de: "Pelletofen", en: "Pellet stove" },
      { nl: "BBQ", de: "Grill", en: "BBQ" },
      { nl: "Vuurschaal", de: "Feuerschale", en: "Fire pit" },
      { nl: "Vaatwasser", de: "Geschirrspüler", en: "Dishwasher" },
      { nl: "Wasmachine", de: "Waschmaschine", en: "Washing machine" },
      { nl: "Nespresso & filterkoffie", de: "Nespresso & Filterkaffee", en: "Nespresso & filter coffee" },
      { nl: "Smart TV", de: "Smart TV", en: "Smart TV" },
      { nl: "Harman Kardon speaker", de: "Harman Kardon Lautsprecher", en: "Harman Kardon speaker" },
      { nl: "Parkeren (3 auto's)", de: "Parken (3 Autos)", en: "Parking (3 cars)" },
      { nl: "Trampoline", de: "Trampolin", en: "Trampoline" },
      { nl: "Babybed & kinderstoel", de: "Babybett & Hochstuhl", en: "Baby bed & high chair" },
      { nl: "Speelgoed (Lego, Kapla, Uno, Rummikub)", de: "Spielzeug (Lego, Kapla, Uno, Rummikub)", en: "Toys (Lego, Kapla, Uno, Rummikub)" },
      { nl: "Parasol, bergkist & 2 ligbedden", de: "Sonnenschirm, Aufbewahrungstruhe & 2 Liegen", en: "Parasol, storage chest & 2 sun loungers" },
      { nl: "Neptune matrassen", de: "Neptune Matratzen", en: "Neptune mattresses" },
    ],
    pricing: {
      cleaningFee: 150,
      linenPerPerson: 12.5,
      touristTaxPerPersonPerNight: 2.3,
    },
  },
];

// Helper functies
export function getPropertyBySlug(slug: string): LocalProperty | undefined {
  return properties.find((p) => p.slug === slug);
}

export function getAllProperties(): LocalProperty[] {
  return properties;
}
