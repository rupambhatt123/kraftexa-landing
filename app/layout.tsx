import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import rawWebsiteData from "@/data/kraftexaWebsiteData.json";
import { WebsiteData } from "@/types/websiteData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["600", "700"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const websiteData = rawWebsiteData as WebsiteData;

export const metadata: Metadata = {
  title: `${websiteData.common.brandName} | ${websiteData.common.tagline}`,
  description:
    websiteData.categories.Packaging.sections.HeroSection.variants
      .KraftexaHero1.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { common, categories } = websiteData;
  const template = categories.Packaging.templateComponents["template-1"];
  const sections = categories.Packaging.sections;

  const headerVariant = template.shared.Header;
  const footerVariant = template.shared.Footer;

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-[#FAFBFD] text-[#0D2B45] antialiased overflow-x-hidden [font-family:var(--font-jakarta),ui-sans-serif,system-ui,sans-serif] [&_h1]:[font-family:var(--font-playfair),Georgia,serif] [&_h2]:[font-family:var(--font-playfair),Georgia,serif] [&_h3]:[font-family:var(--font-playfair),Georgia,serif]">
        <div className="w-full max-w-[1440px] mx-auto min-h-screen flex flex-col bg-white shadow-[0_0_40px_rgba(13,43,69,0.04)]">
          {headerVariant === "KraftexaHeader1" && (
            <Navbar
              data={sections.Header.variants.KraftexaHeader1}
              brandName={common.brandName}
              tagline={common.tagline}
            />
          )}

          <div className="flex-1">{children}</div>

          {footerVariant === "KraftexaFooter1" && (
            <Footer
              data={sections.Footer.variants.KraftexaFooter1}
              brandName={common.brandName}
              tagline={common.tagline}
            />
          )}
        </div>
      </body>
    </html>
  );
}

