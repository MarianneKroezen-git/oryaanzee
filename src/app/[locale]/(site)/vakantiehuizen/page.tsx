import { setRequestLocale } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";
import { Users, BedDouble, Bath, MapPin } from "lucide-react";
import { getAllProperties, type LocalProperty } from "@/data/properties";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function PropertiesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const properties = getAllProperties();

  return <PropertiesContent locale={locale} properties={properties} />;
}

const LABELS = {
  nl: {
    title: "Onze Vakantiehuizen",
    subtitle: "Ontdek onze luxe accommodaties aan de Noordzeekust",
    guests: "gasten",
    bedrooms: "slaapkamers",
    bathrooms: "badkamers",
    from: "Vanaf",
    perNight: "per nacht",
    viewProperty: "Bekijk accommodatie",
    bookNow: "Direct boeken",
  },
  de: {
    title: "Unsere Ferienhäuser",
    subtitle: "Entdecken Sie unsere luxuriösen Unterkünfte an der Nordseeküste",
    guests: "Gäste",
    bedrooms: "Schlafzimmer",
    bathrooms: "Badezimmer",
    from: "Ab",
    perNight: "pro Nacht",
    viewProperty: "Unterkunft ansehen",
    bookNow: "Jetzt buchen",
  },
  en: {
    title: "Our Holiday Homes",
    subtitle: "Discover our luxury accommodations on the North Sea coast",
    guests: "guests",
    bedrooms: "bedrooms",
    bathrooms: "bathrooms",
    from: "From",
    perNight: "per night",
    viewProperty: "View property",
    bookNow: "Book now",
  },
};

function PropertiesContent({
  locale,
  properties,
}: {
  locale: string;
  properties: LocalProperty[];
}) {
  const labels = LABELS[locale as keyof typeof LABELS] || LABELS.nl;

  const getLocalized = (obj: { nl: string; de: string; en: string }) => {
    return obj[locale as "nl" | "de" | "en"] ?? obj.nl;
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center">
        <Image
          src="/images/hero.jpg"
          alt="Vakantiehuizen Egmond aan Zee"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center px-4 text-white">
          <h1 className="text-4xl md:text-5xl font-light mb-4">
            {labels.title}
          </h1>
          <p className="text-xl text-white/90 font-light max-w-2xl mx-auto">
            {labels.subtitle}
          </p>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-16 px-4 bg-[#f9f7f4]">
        <div className="max-w-6xl mx-auto">
          <div className="grid gap-8">
            {properties.map((property) => {
              const name = getLocalized(property.name);
              const headline = getLocalized(property.headline);
              const description = getLocalized(property.description);
              const location = getLocalized(property.location);

              return (
                <div
                  key={property.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
                >
                  <div className="grid md:grid-cols-2 gap-0">
                    {/* Image */}
                    <Link
                      href={`/${locale}/vakantiehuizen/${property.slug}`}
                      className="relative h-72 md:h-full min-h-[300px] overflow-hidden group"
                    >
                      <Image
                        src={property.mainImage}
                        alt={name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </Link>

                    {/* Content */}
                    <div className="p-8 flex flex-col">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h2 className="text-2xl font-medium text-gray-800 mb-2">
                            {name}
                          </h2>
                          <p className="text-[#b8956b] font-medium">
                            {headline}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
                        <MapPin className="w-4 h-4" />
                        <span>{location}</span>
                      </div>

                      <p className="text-gray-600 mb-6 line-clamp-3 flex-grow">
                        {description}
                      </p>

                      {/* Features */}
                      <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-[#b8956b]" />
                          <span>{property.guests} {labels.guests}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <BedDouble className="w-4 h-4 text-[#b8956b]" />
                          <span>{property.bedrooms} {labels.bedrooms}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Bath className="w-4 h-4 text-[#b8956b]" />
                          <span>{property.bathrooms} {labels.bathrooms}</span>
                        </div>
                      </div>

                      {/* Price and CTA */}
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div>
                          <span className="text-sm text-gray-500">{labels.from}</span>
                          <div className="text-2xl font-medium text-gray-800">
                            €{property.pricePerNight}
                            <span className="text-sm font-normal text-gray-500 ml-1">
                              {labels.perNight}
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <Link
                            href={`/${locale}/vakantiehuizen/${property.slug}`}
                            className="px-5 py-2.5 border-2 border-[#b8956b] text-[#b8956b] rounded-full font-medium hover:bg-[#b8956b] hover:text-white transition-colors text-sm"
                          >
                            {labels.viewProperty}
                          </Link>
                          <Link
                            href={`/${locale}/boeken?property=${property.slug}`}
                            className="px-5 py-2.5 bg-[#b8956b] text-white rounded-full font-medium hover:bg-[#a07d5a] transition-colors text-sm"
                          >
                            {labels.bookNow}
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
