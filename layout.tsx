import type { Metadata, Viewport } from "next";
import { Sora, IBM_Plex_Sans, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import LangProvider from "@/components/LangProvider";

const display = Sora({ subsets: ["latin"], variable: "--font-display", weight: ["500", "700"] });
const body = IBM_Plex_Sans({ subsets: ["latin"], variable: "--font-body", weight: ["400", "500"] });
const ar = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], variable: "--font-ar", weight: ["400", "500", "700"] });

export const metadata: Metadata = {
  title: "Yassin Abdo – Mechatronics Engineer | ياسين عبده",
  description: "Mechatronics engineer working in solar energy systems, electrical engineering and autonomous robotics. مهندس ميكاترونكس في أنظمة الطاقة الشمسية والروبوتات.",
  keywords: ["Mechatronics Engineer", "Solar Energy", "Off-Grid", "ROS 2", "Robotics", "ميكاترونكس", "طاقة شمسية"],
  openGraph: { title: "Yassin Abdo – Mechatronics Engineer", description: "Engineering Ideas into Practical Solutions.", type: "website" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#0a1628" };

const jsonLd = { "@context": "https://schema.org", "@type": "Person", name: "Yassin Abdo", alternateName: "ياسين عبده", jobTitle: "Mechatronics Engineer" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning className={`${display.variable} ${body.variable} ${ar.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
