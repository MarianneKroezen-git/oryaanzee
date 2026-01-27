import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Users, BedDouble, Bath, MapPin, Check } from "lucide-react";
import { PropertyGallery, PropertyGalleryHero } from "@/components/PropertyGallery";
import { getPropertyBySlug, type LocalProperty } from "@/data/properties";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export default async function PropertyDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const property = getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  return <PropertyContent locale={locale} property={property} />;
}

function PropertyContent({
  locale,
  property,
}: {
  locale: string;
  property: LocalProperty;
}) {
  const t = useTranslations("property");
  const tCommon = useTranslations("common");

  // Helper om gelokaliseerde waarde te krijgen
  const getLocalized = (obj: { nl: string; de: string; en: string }) => {
    return obj[locale as "nl" | "de" | "en"] ?? obj.nl;
  };

  const getLocalizedArray = (obj: { nl: string[]; de: string[]; en: string[] }) => {
    return obj[locale as "nl" | "de" | "en"] ?? obj.nl;
  };

  const name = getLocalized(property.name);
  const headline = getLocalized(property.headline);
  const description = getLocalized(property.description);
  const location = getLocalized(property.location);
  const perfectFor = getLocalizedArray(property.perfectFor);
  const highlights = getLocalizedArray(property.highlights);

  return (
    <>
      {/* Hero Section with Gallery */}
      <section className="pt-8 pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-6 text-sm text-gray-500">
            <Link href={`/${locale}`} className="hover:text-[#b8956b]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href={`/${locale}/vakantiehuizen`} className="hover:text-[#b8956b]">
              {tCommon("properties")}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-800">{name}</span>
          </nav>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-light mb-2 text-gray-800">
            {name}
          </h1>

          {/* Headline */}
          <p className="text-lg text-[#b8956b] mb-4">{headline}</p>

          {/* Location */}
          {location && (
            <div className="flex items-center gap-2 text-gray-600 mb-8">
              <MapPin className="w-5 h-5 text-[#b8956b]" />
              <span>{location}</span>
            </div>
          )}

          {/* Hero Gallery */}
          {property.gallery.length > 0 && (
            <PropertyGalleryHero images={property.gallery} propertyName={name} />
          )}
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 px-4 bg-[#f9f7f4]">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Key Stats */}
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <div className="grid grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-[#f9f7f4] rounded-full flex items-center justify-center mx-auto mb-3">
                      <Users className="w-6 h-6 text-[#b8956b]" />
                    </div>
                    <div className="text-2xl font-medium text-gray-800">{property.guests}</div>
                    <div className="text-sm text-gray-500">{t("guests")}</div>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-[#f9f7f4] rounded-full flex items-center justify-center mx-auto mb-3">
                      <BedDouble className="w-6 h-6 text-[#b8956b]" />
                    </div>
                    <div className="text-2xl font-medium text-gray-800">{property.bedrooms}</div>
                    <div className="text-sm text-gray-500">{t("bedrooms")}</div>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-[#f9f7f4] rounded-full flex items-center justify-center mx-auto mb-3">
                      <Bath className="w-6 h-6 text-[#b8956b]" />
                    </div>
                    <div className="text-2xl font-medium text-gray-800">{property.bathrooms}</div>
                    <div className="text-sm text-gray-500">{t("bathrooms")}</div>
                  </div>
                </div>
              </div>

              {/* Perfect For */}
              {perfectFor.length > 0 && (
                <div>
                  <h2 className="text-2xl font-light mb-6 text-gray-800">Perfect voor</h2>
                  <div className="flex flex-wrap gap-3">
                    {perfectFor.map((item, index) => (
                      <span
                        key={index}
                        className="bg-white px-4 py-2 rounded-full text-gray-700 shadow-sm"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Description */}
              <div>
                <h2 className="text-2xl font-light mb-6 text-gray-800">{t("description")}</h2>
                <p className="text-gray-600 leading-relaxed whitespace-pre-line">{description}</p>
              </div>

              {/* Highlights */}
              {highlights.length > 0 && (
                <div>
                  <h2 className="text-2xl font-light mb-6 text-gray-800">Highlights</h2>
                  <ul className="grid md:grid-cols-2 gap-3">
                    {highlights.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-[#b8956b] mt-0.5 shrink-0" />
                        <span className="text-gray-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Amenities */}
              {property.amenities && property.amenities.length > 0 && (
                <div>
                  <h2 className="text-2xl font-light mb-6 text-gray-800">{t("amenities")}</h2>
                  <ul className="grid md:grid-cols-2 gap-3">
                    {property.amenities.map((amenity, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-[#b8956b] shrink-0" />
                        <span className="text-gray-600">{getLocalized(amenity)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Sidebar - Booking Card */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-8 shadow-md sticky top-8">
                {/* Price */}
                <div className="mb-6">
                  <div className="text-sm text-gray-500 mb-1">{t("from")}</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-medium text-gray-800">
                      €{property.pricePerNight}
                    </span>
                    <span className="text-gray-500">{t("perNight")}</span>
                  </div>
                  {property.pricePerNightMax > property.pricePerNight && (
                    <div className="text-sm text-gray-500 mt-1">
                      tot €{property.pricePerNightMax} {t("perNight")}
                    </div>
                  )}
                </div>

                {/* Additional costs */}
                <div className="mb-6 p-4 bg-[#f9f7f4] rounded-lg text-sm">
                  <div className="font-medium text-gray-800 mb-2">Bijkomende kosten:</div>
                  <ul className="space-y-1 text-gray-600">
                    <li>Eindschoonmaak: €{property.pricing.cleaningFee}</li>
                    <li>Bedlinnen & handdoeken: €{property.pricing.linenPerPerson} p.p.</li>
                    <li>Toeristenbelasting: €{property.pricing.touristTaxPerPersonPerNight} p.p.p.n.</li>
                  </ul>
                </div>

                {/* CTA Buttons */}
                <div className="space-y-3">
                  <Link
                    href={`/${locale}/boeken?property=${property.slug}`}
                    className="block w-full bg-[#b8956b] hover:bg-[#a07d5a] text-white text-center px-6 py-4 rounded-full font-medium transition-colors"
                  >
                    {t("checkAvailability")}
                  </Link>
                  <Link
                    href={`/${locale}/contact?property=${property.slug}`}
                    className="block w-full border-2 border-[#b8956b] text-[#b8956b] hover:bg-[#b8956b] hover:text-white text-center px-6 py-4 rounded-full font-medium transition-colors"
                  >
                    Vraag informatie
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Gallery Section */}
      {property.gallery.length > 5 && (
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-light mb-8 text-gray-800">
              Alle foto&apos;s ({property.gallery.length})
            </h2>
            <PropertyGallery images={property.gallery} propertyName={name} />
          </div>
        </section>
      )}

      {/* Other Properties CTA */}
      <section className="py-16 px-4 bg-[#f9f7f4]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-light mb-4 text-gray-800">
            Bekijk onze andere vakantiehuizen
          </h2>
          <p className="text-gray-600 mb-8">
            Ontdek onze andere unieke accommodaties in Egmond aan Zee
          </p>
          <Link
            href={`/${locale}/vakantiehuizen`}
            className="inline-block border-2 border-[#b8956b] text-[#b8956b] hover:bg-[#b8956b] hover:text-white px-8 py-3 rounded-full font-medium transition-colors"
          >
            {tCommon("viewAll")}
          </Link>
        </div>
      </section>
    </>
  );
}
