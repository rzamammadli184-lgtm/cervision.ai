import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "../globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cervision.az | Innovation Ecosystem & AI Studio",
  description: "Azerbaijan's leading Innovation Ecosystem, AI Studio, Product Development Hub, and Future Venture Builder.",
};

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getDictionary } from "@/dictionaries";
import { Locale } from "@/i18n";

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: Locale }>;
}>) {
  const { locale } = await params;
  const dict = await getDictionary(locale);

  return (
    <html
      lang={locale}
      className={`${poppins.variable} font-sans h-full antialiased dark`}
      style={{ colorScheme: "dark" }}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col bg-bg-primary text-text-primary font-sans">
        <Navbar dict={dict.nav} locale={locale} />
        <main className="flex-grow pt-24">{children}</main>
        <Footer dict={dict.footer} />
      </body>
    </html>
  );
}
