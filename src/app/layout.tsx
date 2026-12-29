import type { Metadata } from "next";
import { Archivo_Black, Open_Sans } from "next/font/google";

import { Footer } from "@/components/store/footer";
import { Header } from "@/components/store/header";
import { LoginDialog } from "@/components/store/login-dialog";
import { SaleBanner } from "@/components/store/sale-banner";
import { StoreProvider } from "@/components/store/store-provider";
import { isSaleActive } from "@/lib/config";

import "./globals.css";

const body = Open_Sans({ subsets: ["latin"], variable: "--font-body" });
const heading = Archivo_Black({ weight: "400", subsets: ["latin"], variable: "--font-heading" });

export const metadata: Metadata = {
  title: "AzurSMP Store",
  description: "Ranks, shards, spawners, crate keys and bundles for the AzurSMP Minecraft server.",
};

// Re-render periodically so the sale ends on time.
export const revalidate = 60;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const onSale = isSaleActive();

  return (
    <html lang="en" className={`${body.variable} ${heading.variable}`}>
      <body className="font-sans antialiased">
        <StoreProvider>
          <Header onSale={onSale} />
          {onSale && <SaleBanner />}
          <main className="mx-auto max-w-[1856px] space-y-6 px-4 py-6 sm:px-12">{children}</main>
          <Footer />
          <LoginDialog />
        </StoreProvider>
      </body>
    </html>
  );
}
