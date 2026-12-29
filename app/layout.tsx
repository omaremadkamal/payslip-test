import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";
import { AppDataProvider } from "./context/AppDataContext";

const latin = localFont({
  src: "./fonts/PlusJakartaSans.woff2",
  variable: "--font-latin",
  weight: "200 800",
});

const inter = localFont({
  src: "./fonts/Inter.woff2",
  variable: "--font-inter",
  weight: "100 900",
});

const arabic = localFont({
  src: [
    { path: "./fonts/Tajawal-400.woff2", weight: "400" },
    { path: "./fonts/Tajawal-500.woff2", weight: "500" },
    { path: "./fonts/Tajawal-700.woff2", weight: "700" },
  ],
  variable: "--font-arabic",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "Payroll Slips - 100% Egyptian Payroll Compliance",
  description:
    "Smart automated payroll platform for Egyptian businesses. Fully compliant with Egyptian tax and social insurance regulations.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${latin.variable} ${inter.variable} ${arabic.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          <AppDataProvider>{children}</AppDataProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
