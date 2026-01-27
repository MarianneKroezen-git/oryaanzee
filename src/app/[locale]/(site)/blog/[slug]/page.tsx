import { setRequestLocale } from "next-intl/server";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  return (
    <div className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-light text-center mb-8 text-gray-800">
          Blog: {slug}
        </h1>
        <p className="text-center text-gray-600">
          Blog post - coming soon
        </p>
      </div>
    </div>
  );
}
