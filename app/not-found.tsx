import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="font-display text-6xl text-burgundy">404</p>
      <p className="mt-4 text-sm text-charcoal/60">الصفحة غير موجودة — Page not found</p>
      <Link
        href="/ar"
        className="mt-8 bg-burgundy px-8 py-3.5 text-sm text-ivory hover:bg-burgundy-dark"
      >
        الرئيسية / Home
      </Link>
    </div>
  );
}
