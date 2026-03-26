export type InfoCard = {
  slug: string;
  title: string;
  summary: string;
  details: string[];
};

export const ibrohimInfoCards: InfoCard[] = [
  {
    slug: "frontend-dasturchi",
    title: "Frontend dasturchi",
    summary:
      "Ibrohim zamonaviy frontend texnologiyalari bilan ishlaydi va qulay, tezkor interfeyslar yaratishni yaxshi ko'radi.",
    details: [
      "Ibrohim HTML, CSS va JavaScript asoslarini mukammal biladi va ularni real loyihalarda ishonchli qo'llaydi.",
      "U React va Next.js kabi texnologiyalar bilan ishlashni yoqtiradi, komponentlar arxitekturasini toza va qayta ishlatish uchun qulay tarzda quradi.",
      "Uning maqsadi - foydalanuvchiga qulay, tez yuklanadigan va ko'rinish jihatidan chiroyli interfeyslar yaratish.",
    ],
  },
  {
    slug: "cs2-oyinchi",
    title: "CS2 bo'yicha kuchli o'yinchi",
    summary:
      "Counter-Strike 2 o'yinida yuqori natijalar ko'rsatadi va jamoaviy o'yinda tezkor qarorlar qabul qiladi.",
    details: [
      "Ibrohim CS2da aniq otish, xarita nazorati va pozitsiya tanlash bo'yicha tajribaga ega.",
      "U jamoa bilan ishlashda taktika va kommunikatsiyaga katta ahamiyat beradi, bu esa g'alaba sari yetaklaydi.",
      "Doimiy mashg'ulot va tahlil orqali o'yin mahoratini oshirib borishni maqsad qilgan.",
    ],
  },
  {
    slug: "biznesman-bolish",
    title: "Biznesman bo'lish maqsadi",
    summary:
      "Kelajakda o'z biznesini yo'lga qo'yib, foydali mahsulot va xizmatlar yaratishni rejalashtiradi.",
    details: [
      "Ibrohim tadbirkorlik, marketing va mijozlar bilan ishlash bo'yicha bilimlarini doimiy oshirib boradi.",
      "U zamonaviy texnologiyalarni biznesga moslashtirib, foydalanuvchi muammolarini hal qiladigan yechimlar yaratishni xohlaydi.",
      "Uning maqsadi - barqaror biznes qurish, jamoa yaratish va jamiyatga qiymat qo'shish.",
    ],
  },
];

export function getIbrohimInfo(slug: string) {
  return ibrohimInfoCards.find((card) => card.slug === slug) ?? null;
}
