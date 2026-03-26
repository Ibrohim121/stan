import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-6 text-center">
        <h1 className="text-4xl font-bold text-gray-900">Xush kelibsiz</h1>
        <p className="mt-4 text-base text-gray-600">
          Ibrohimning profil sahifasiga o'tish uchun quyidagi tugmani bosing.
        </p>
        <Link
          href="/ibrohim"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
        >
          Ibrohim sahifasiga o'tish
        </Link>
      </div>
    </div>
  );
}
