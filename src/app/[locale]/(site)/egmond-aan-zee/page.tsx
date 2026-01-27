import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function EgmondPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <EgmondContent />;
}

function EgmondContent() {
  const t = useTranslations("home");

  return (
    <div className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-light text-center mb-8 text-gray-800">
          {t("area.title")}
        </h1>
        <p className="text-center text-gray-600">
          Egmond aan Zee page - coming soon
        </p>
      </div>
    </div>
  );
}
