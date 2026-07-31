import type { Metadata } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getLanguage } from "@/lib/i18n";

export const metadata: Metadata = {
  title: {
    default: "Lab Station | Burgers & Tacos",
    template: "%s | Lab Station",
  },
  description:
    "Lab Station — an experimental burger and tacos experience built around bold flavors, hazard-yellow energy and unapologetically loaded creations.",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const lang = getLanguage(await cookies());

  return (
    <html lang={lang}>
      <body>
        <Header lang={lang} />
        <main>{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
