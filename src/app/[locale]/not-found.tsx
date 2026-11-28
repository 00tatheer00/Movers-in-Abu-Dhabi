import Link from "next/link";
export default function NotFound() {
  return (
    <div className="grid min-h-[60vh] place-items-center px-4 text-center">
      <div>
        <p className="text-7xl font-bold tracking-tight text-ink">404</p>
        <p className="mt-3 text-ink">Page not found · الصفحة غير موجودة</p>
        <Link href="/en/" className="mt-6 inline-block rounded-lg bg-navy px-6 py-3 font-semibold text-white">Home</Link>
      </div>
    </div>
  );
}
