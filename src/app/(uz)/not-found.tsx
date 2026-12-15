import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-[32px] font-bold tracking-[-0.02em]">Sahifa topilmadi · Страница не найдена</h1>
      <div className="mt-6 flex gap-6 text-[15px] font-semibold text-emerald-deep">
        <Link href="/">Bosh sahifa</Link>
        <Link href="/ru">Главная</Link>
        <Link href="/maqolalar">Maqolalar</Link>
      </div>
    </div>
  );
}
