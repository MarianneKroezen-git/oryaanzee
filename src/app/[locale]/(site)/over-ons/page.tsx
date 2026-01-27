import { setRequestLocale } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";
import { Heart, Home, Sun, Users } from "lucide-react";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <AboutContent locale={locale} />;
}

const CONTENT = {
  nl: {
    hero: {
      title: "Over Ons",
      subtitle: "De familie achter Ory aan Zee",
    },
    intro: {
      title: "Welkom bij Ory aan Zee",
      paragraphs: [
        "Wij zijn een familie die al jaren verliefd is op de Nederlandse kust. Egmond aan Zee heeft ons hart gestolen met zijn eindeloze stranden, de geur van de zee en die heerlijke rust die je alleen aan de kust kunt vinden.",
        "Onze vakantiehuizen zijn niet zomaar verhuurwoningen – het zijn onze droomhuizen. Plekken waar we zelf graag komen, waar we herinneringen maken met onze eigen familie en vrienden.",
      ],
    },
    values: [
      {
        icon: "heart",
        title: "Persoonlijke Aandacht",
        text: "Altijd bereikbaar voor al je vragen",
      },
      {
        icon: "home",
        title: "Thuis aan Zee",
        text: "Warm, gezellig en volledig uitgerust",
      },
      {
        icon: "sun",
        title: "Rust & Ruimte",
        text: "Privacy op loopafstand van het strand",
      },
      {
        icon: "users",
        title: "Familievriendelijk",
        text: "Alles aanwezig voor jong en oud",
      },
    ],
    quote: {
      text: "Elk detail is met zorg gekozen omdat we willen dat jij je net zo thuis voelt als wij.",
    },
    story: {
      title: "Ons Verhaal",
      paragraphs: [
        "Het begon met één vakantiehuis – een plek waar we zelf tot rust kwamen na drukke werkweken. Al snel merkten we dat we die ervaring wilden delen met anderen.",
        "Nu, met drie prachtige accommodaties, is dat gevoel niet veranderd. We komen er nog steeds graag. We kennen elk hoekje, elke zonsondergang, elk gezellig restaurantje in het dorp.",
        "Die kennis en passie delen we graag met jou.",
      ],
    },
    philosophy: {
      title: "Onze Filosofie",
      text: "We geloven dat een vakantie begint zodra je de deur opent. Daarom zorgen we ervoor dat alles perfect in orde is: verse bloemen bij aankomst, een volledig uitgeruste keuken, zachte bedden en alle gemakken van thuis. Geen gedoe, alleen genieten.",
    },
    cta: {
      title: "Kom je ook?",
      text: "Ontdek onze vakantiehuizen en vind jouw perfecte plek aan zee.",
      button: "Bekijk onze huizen",
    },
  },
  de: {
    hero: {
      title: "Über Uns",
      subtitle: "Die Familie hinter Ory aan Zee",
    },
    intro: {
      title: "Willkommen bei Ory aan Zee",
      paragraphs: [
        "Wir sind eine Familie, die seit Jahren in die niederländische Küste verliebt ist. Egmond aan Zee hat unser Herz gestohlen mit seinen endlosen Stränden, dem Duft des Meeres und dieser wunderbaren Ruhe.",
        "Unsere Ferienhäuser sind nicht einfach Mietobjekte – es sind unsere Traumhäuser. Orte, an die wir selbst gerne kommen, wo wir Erinnerungen mit unserer Familie schaffen.",
      ],
    },
    values: [
      {
        icon: "heart",
        title: "Persönliche Betreuung",
        text: "Immer erreichbar für alle Fragen",
      },
      {
        icon: "home",
        title: "Zuhause am Meer",
        text: "Warm, gemütlich und vollständig ausgestattet",
      },
      {
        icon: "sun",
        title: "Ruhe & Raum",
        text: "Privatsphäre in Strandnähe",
      },
      {
        icon: "users",
        title: "Familienfreundlich",
        text: "Alles für Jung und Alt",
      },
    ],
    quote: {
      text: "Jedes Detail wurde mit Sorgfalt ausgewählt, damit Sie sich genauso zu Hause fühlen wie wir.",
    },
    story: {
      title: "Unsere Geschichte",
      paragraphs: [
        "Es begann mit einem Ferienhaus – einem Ort, an dem wir selbst nach arbeitsreichen Wochen zur Ruhe kamen. Bald merkten wir, dass wir diese Erfahrung teilen wollten.",
        "Jetzt, mit drei wunderschönen Unterkünften, hat sich dieses Gefühl nicht geändert. Wir kommen immer noch gerne her. Wir kennen jede Ecke, jeden Sonnenuntergang.",
        "Dieses Wissen und diese Leidenschaft teilen wir gerne mit Ihnen.",
      ],
    },
    philosophy: {
      title: "Unsere Philosophie",
      text: "Wir glauben, dass ein Urlaub beginnt, sobald Sie die Tür öffnen. Deshalb sorgen wir dafür, dass alles perfekt ist: frische Blumen bei der Ankunft, eine voll ausgestattete Küche, weiche Betten und alle Annehmlichkeiten von zu Hause. Kein Stress, nur Genuss.",
    },
    cta: {
      title: "Kommen Sie auch?",
      text: "Entdecken Sie unsere Ferienhäuser und finden Sie Ihren perfekten Platz am Meer.",
      button: "Unsere Häuser ansehen",
    },
  },
  en: {
    hero: {
      title: "About Us",
      subtitle: "The family behind Ory aan Zee",
    },
    intro: {
      title: "Welcome to Ory aan Zee",
      paragraphs: [
        "We are a family that has been in love with the Dutch coast for years. Egmond aan Zee has stolen our hearts with its endless beaches, the scent of the sea, and that wonderful tranquility.",
        "Our holiday homes are not just rental properties – they are our dream houses. Places where we love to come ourselves, where we create memories with our family and friends.",
      ],
    },
    values: [
      {
        icon: "heart",
        title: "Personal Attention",
        text: "Always available for your questions",
      },
      {
        icon: "home",
        title: "Home by the Sea",
        text: "Warm, cozy and fully equipped",
      },
      {
        icon: "sun",
        title: "Peace & Space",
        text: "Privacy within walking distance of the beach",
      },
      {
        icon: "users",
        title: "Family Friendly",
        text: "Everything for young and old",
      },
    ],
    quote: {
      text: "Every detail has been carefully chosen because we want you to feel just as at home as we do.",
    },
    story: {
      title: "Our Story",
      paragraphs: [
        "It started with one holiday home – a place where we ourselves could unwind after busy work weeks. Soon we realized we wanted to share that experience with others.",
        "Now, with three beautiful accommodations, that feeling hasn't changed. We still love coming here. We know every corner, every sunset, every cozy restaurant in the village.",
        "We're happy to share that knowledge and passion with you.",
      ],
    },
    philosophy: {
      title: "Our Philosophy",
      text: "We believe that a holiday begins the moment you open the door. That's why we make sure everything is perfect: fresh flowers upon arrival, a fully equipped kitchen, soft beds, and all the comforts of home. No hassle, just enjoyment.",
    },
    cta: {
      title: "Will you join us?",
      text: "Discover our holiday homes and find your perfect spot by the sea.",
      button: "View our homes",
    },
  },
};

const IconMap = {
  heart: Heart,
  home: Home,
  sun: Sun,
  users: Users,
};

function AboutContent({ locale }: { locale: string }) {
  const content = CONTENT[locale as keyof typeof CONTENT] || CONTENT.nl;

  return (
    <>
      {/* Hero Section - matching homepage style */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center">
        <Image
          src="/images/properties/beach-house/Beach-House-Beach-Cottage.jpg"
          alt="Ory aan Zee"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/50" />
        <div className="relative z-10 text-center px-4 text-white max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light mb-4 tracking-wide">
            {content.hero.title}
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-light">
            {content.hero.subtitle}
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-light text-gray-800 mb-8">
            {content.intro.title}
          </h2>
          {content.intro.paragraphs.map((paragraph, index) => (
            <p key={index} className="text-lg text-gray-600 leading-relaxed mb-6 last:mb-0">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {/* Values Section - matching homepage "Why Us" style */}
      <section className="py-24 px-4 bg-[#f9f7f4]">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {content.values.map((value, index) => {
              const Icon = IconMap[value.icon as keyof typeof IconMap];
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                    <Icon className="w-7 h-7 text-[#b8956b]" />
                  </div>
                  <h3 className="text-xl font-medium mb-2 text-gray-800">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">
                    {value.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <blockquote className="text-2xl md:text-3xl font-light text-gray-700 italic leading-relaxed">
            "{content.quote.text}"
          </blockquote>
        </div>
      </section>

      {/* Story Section with Image - matching homepage "Area" style */}
      <section className="py-24 px-4 bg-[#f9f7f4]">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl md:text-4xl font-light mb-8 text-gray-800">
                {content.story.title}
              </h2>
              {content.story.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-lg text-gray-600 leading-relaxed mb-4 last:mb-0">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="relative h-80 md:h-[450px] rounded-2xl overflow-hidden order-1 md:order-2">
              <Image
                src="/images/properties/beach-house/Beach House haard.jpg"
                alt="Beach House interieur"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-80 md:h-[450px] rounded-2xl overflow-hidden">
              <Image
                src="/images/properties/beach-house/Beach House terrasvoor.jpg"
                alt="Beach House terras"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-light mb-8 text-gray-800">
                {content.philosophy.title}
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                {content.philosophy.text}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-[#b8956b]">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-light mb-6">
            {content.cta.title}
          </h2>
          <p className="text-xl text-white/90 mb-10 font-light">
            {content.cta.text}
          </p>
          <Link
            href={`/${locale}/vakantiehuizen`}
            className="inline-block bg-white text-[#b8956b] hover:bg-gray-100 px-10 py-4 rounded-full font-medium text-lg transition-colors"
          >
            {content.cta.button}
          </Link>
        </div>
      </section>
    </>
  );
}
