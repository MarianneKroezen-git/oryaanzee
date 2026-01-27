import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { PoliciesContent } from "@/components/policies/PoliciesContent";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function PoliciesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("policies");

  return (
    <div className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-light text-center mb-4 text-gray-800">
          {t("title")}
        </h1>
        <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
          {t("subtitle")}
        </p>

        <PoliciesContent locale={locale} />
      </div>
    </div>
  );
}
