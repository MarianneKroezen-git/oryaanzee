import { setRequestLocale } from "next-intl/server";
import { getAllProperties } from "@/data/properties";
import { BookingFlow } from "./BookingFlow";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ property?: string }>;
};

export default async function BookingPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { property: propertySlug } = await searchParams;
  setRequestLocale(locale);

  const properties = getAllProperties();

  return (
    <BookingFlow
      locale={locale}
      properties={properties}
      initialPropertySlug={propertySlug}
    />
  );
}
