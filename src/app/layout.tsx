import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/Providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "SprøjteLog — sprøjtejournal til anlægsgartnere",
  description:
    "Log sprøjtning på 1 minut. PDF-kopi til kommune og kunde. Bilag 7-klar.",
  applicationName: "SprøjteLog",
  appleWebApp: {
    capable: true,
    title: "SprøjteLog",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1f6b3a",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="da">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
