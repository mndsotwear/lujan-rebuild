import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "next-themes";
import "./globals.css";

// Loaded from the `vazirmatn` npm package, so the site does not depend on Google Fonts.
// One variable-weight file covers every font weight.
const vazirmatn = localFont({
  src: "../node_modules/vazirmatn/fonts/webfonts/Vazirmatn[wght].woff2",
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  title: "فروشگاه لوجان",
  description: "فروشگاه اینترنتی کالاهای تهلنجی",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // lang="fa" + dir="rtl": the whole page reads right-to-left.
    // suppressHydrationWarning: next-themes adds the "dark" class before React loads.
    <html
      lang="fa"
      dir="rtl"
      suppressHydrationWarning
      className={`${vazirmatn.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
