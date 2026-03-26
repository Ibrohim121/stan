import Link from "next/link";
import { ibrohimInfoCards } from "../_data/ibrohimInfo";
import ProfileCard from "./ProfileCard";

export default function IbrohimPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:sticky lg:top-8 lg:self-start">
            <div className="rounded-2xl bg-white p-6 shadow-lg">
              <ProfileCard />
            </div>
          </div>

          <div className="space-y-6 lg:col-span-8">
            <div className="grid gap-6 sm:grid-cols-2">
              {ibrohimInfoCards.map((card, index) => (
                <Link
                  key={card.slug}
                  href={`/ibrohim/${card.slug}`}
                  className={`group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-md ${
                    index === ibrohimInfoCards.length - 1
                      ? "sm:col-span-2"
                      : ""
                  }`}
                >
                  <h2 className="text-lg font-semibold text-gray-900">
                    {card.title}
                  </h2>
                  <p className="mt-2 text-sm text-gray-600">{card.summary}</p>
                  <span className="mt-4 inline-flex items-center text-sm font-semibold text-gray-900">
                    Batafsil
                    <span className="ml-2 transition-transform group-hover:translate-x-1">
                      {"->"}
                    </span>
                  </span>
                </Link>
              ))}
            </div>

            <div className="py-6 text-center">
              <a
                href="#"
                className="text-sm text-gray-500 transition-colors hover:text-gray-700"
              >
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
