import Link from "next/link";
import { notFound } from "next/navigation";
import { getIbrohimInfo } from "../../_data/ibrohimInfo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const card = getIbrohimInfo(slug);

  if (!card) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="mx-auto max-w-3xl px-4 py-10">
        <Link
          href="/ibrohim"
          className="inline-flex items-center text-sm font-semibold text-gray-700 transition hover:text-gray-900"
        >
          {"<-"} Ortga
        </Link>

        <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-semibold text-gray-900">{card.title}</h1>
          <p className="mt-2 text-sm text-gray-600">{card.summary}</p>

          <div className="mt-6 space-y-4 text-sm text-gray-700">
            {card.details.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
