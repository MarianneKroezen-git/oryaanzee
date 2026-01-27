import { setRequestLocale } from "next-intl/server";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function PoliciesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-light text-center mb-8 text-gray-800">
          Beleid & Voorwaarden
        </h1>
        <p className="text-center text-gray-600">
          Policies page - coming soon
        </p>
      </div>
    </div>
  );
}
