import Link from "next/link";
export default function NotFound() {
  return (
    <div className="hero-sky grid min-h-[80vh] place-items-center px-4 text-center text-white">
      <div>
        <p className="font-display text-8xl font-semibold tracking-tight text-brand">404</p>
        <p className="mt-3 text-white/70">Page not found · الصفحة غير موجودة</p>
        <Link href="/en/" className="mt-6 inline-block rounded-full bg-brand px-6 py-3 font-semibold text-navy">Home</Link>
      </div>
    </div>
  );
}
