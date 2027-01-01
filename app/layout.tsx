import type { Metadata } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import "./globals.css";
import { getClinicSchema } from "@/data/site";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const pageTitle = "Laser Lounge | Laser Hair Removal in Denton, Manchester";

export const metadata: Metadata = {
  title: pageTitle,
  description:
    "Laser hair removal with Beckie at Laser Lounge, a calm home-based clinic in Denton, Manchester. Open until 9pm, seven days a week.",
  openGraph: {
    title: pageTitle,
    description:
      "Laser hair removal with Beckie in Denton, Manchester. Open until 9pm, seven days a week.",
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const clinicSchema = getClinicSchema();

  return (
    <html
      lang="en-GB"
      className={`${instrumentSerif.variable} ${manrope.variable}`}
    >
      <body className="min-h-screen bg-stone text-olive antialiased pb-16 md:pb-0">
        <ScrollProgressBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(clinicSchema),
          }}
        />
        {children}
      </body>
    </html>
  );
}
