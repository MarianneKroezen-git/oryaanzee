import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function BlogPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <BlogContent />;
}

function BlogContent() {
  const t = useTranslations("common");

  return (
    <div className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-light text-center mb-8 text-gray-800">
          {t("blog")}
        </h1>
        <p className="text-center text-gray-600">
          Blog overview - coming soon
        </p>
      </div>
    </div>
  );
}
