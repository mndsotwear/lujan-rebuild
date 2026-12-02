import { ThemeToggle } from "@/components/theme-toggle";
import { formatNumber, formatPrice } from "@/lib/format";

// Temporary page to check the font, right-to-left layout and themes.
// It will be replaced by the product list in the next feature.
export default function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10">
      <header className="border-border flex items-center justify-between border-b pb-4">
        <h1 className="text-2xl font-bold">فروشگاه لوجان</h1>
        <ThemeToggle />
      </header>

      <section className="mt-8 space-y-4 leading-8">
        <p>به فروشگاه خوش آمدید. این صفحه برای آزمایش فونت، راست‌به‌چپ و تم ساخته شده است.</p>
        <p className="text-lg font-medium">قیمت نمونه: {formatPrice(4_800_000)}</p>
        <p className="text-muted">موجودی: {formatNumber(15)} عدد</p>
        <p className="border-border ms-6 border-s-4 ps-4">
          این بند با کلاس‌های منطقی (ms و ps) فاصله گرفته و در راست‌به‌چپ درست نمایش داده می‌شود.
        </p>
      </section>
    </main>
  );
}
