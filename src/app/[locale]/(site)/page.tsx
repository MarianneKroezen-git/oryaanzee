import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Home, Heart } from "lucide-react";
import { getAllProperties, type LocalProperty } from "@/data/properties";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const properties = getAllProperties();

  return <HomeContent locale={locale} properties={properties} />;
}

function HomeContent({
  locale,
  properties,
}: {
  locale: string;
  properties: LocalProperty[];
}) {
  const t = useTranslations("home");
  const tProperty = useTranslations("property");
  const tCommon = useTranslations("common");

  // Helper om gelokaliseerde waarde te krijgen
  const getLocalized = (obj: { nl: string; de: string; en: string }) => {
    return obj[locale as "nl" | "de" | "en"] ?? obj.nl;
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-end justify-center pb-20">
        <Image
          src="/images/properties/beach-house/Beach-House-Beach-Cottage.jpg"
          alt="Ory aan Zee - Vakantiehuizen Egmond"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Subtle gradient from bottom for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto text-white">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light mb-6 tracking-wide drop-shadow-lg">
            {t("hero.title")}
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-white/95 font-light drop-shadow-md">
            {t("hero.subtitle")}
          </p>
          <Link
            href={`/${locale}/vakantiehuizen`}
            className="inline-block bg-[#b8956b] hover:bg-[#a07d5a] text-white px-10 py-4 rounded-full font-medium text-lg transition-colors shadow-lg"
          >
            {t("hero.cta")}
          </Link>
        </div>
      </section>

      {/* Properties Section */}
      <section className="py-24 px-4 bg-[#f9f7f4]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light text-center mb-4 text-gray-800">
            {t("properties.title")}
          </h2>
          <p className="text-gray-600 text-center mb-16 text-lg font-light">
            {t("properties.subtitle")}
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => {
              const name = getLocalized(property.name);
              const headline = getLocalized(property.headline);

              return (
                <Link
                  key={property.id}
                  href={`/${locale}/vakantiehuizen/${property.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={property.mainImage}
                      alt={name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-medium mb-2 text-gray-800">
                      {name}
                    </h3>
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                      {headline}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>{property.guests} {tProperty("guests")}</span>
                      <span>•</span>
                      <span>{property.bedrooms} {tProperty("bedrooms")}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light text-center mb-16 text-gray-800">
            {t("why.title")}
          </h2>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#f9f7f4] rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-7 h-7 text-[#b8956b]" />
              </div>
              <h3 className="text-xl font-medium mb-3 text-gray-800">
                {t("why.location")}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t("why.locationDesc")}
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#f9f7f4] rounded-full flex items-center justify-center mx-auto mb-6">
                <Home className="w-7 h-7 text-[#b8956b]" />
              </div>
              <h3 className="text-xl font-medium mb-3 text-gray-800">
                {t("why.comfort")}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t("why.comfortDesc")}
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#f9f7f4] rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-7 h-7 text-[#b8956b]" />
              </div>
              <h3 className="text-xl font-medium mb-3 text-gray-800">
                {t("why.service")}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t("why.serviceDesc")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Area Section */}
      <section className="py-24 px-4 bg-[#f9f7f4]">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-light mb-6 text-gray-800">
                {t("area.title")}
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                {t("area.subtitle")}
              </p>
              <Link
                href={`/${locale}/egmond-aan-zee`}
                className="inline-block border-2 border-[#b8956b] text-[#b8956b] hover:bg-[#b8956b] hover:text-white px-8 py-3 rounded-full font-medium transition-colors"
              >
                {tCommon("learnMore")}
              </Link>
            </div>
            <div className="relative h-80 md:h-96 rounded-2xl overflow-hidden">
              <Image
                src="/images/egmond/vuurtoren.jpg"
                alt="Egmond aan Zee vuurtoren"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
