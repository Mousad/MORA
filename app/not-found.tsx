import Link from "next/link";
export default function NotFound() {
  return (
    <main dir="rtl" className="not-found">
      <span className="wordmark">MORA</span>
      <span className="eyebrow">404 — الصفحة غير موجودة</span>
      <h1>يبدو أن هذه الصفحة أخذت طريقاً آخر.</h1>
      <p>لنعد إلى اختيارات MORA.</p>
      <Link className="button-primary" href="/">
        العودة للرئيسية
      </Link>
    </main>
  );
}
