import type { Metadata } from "next";
import "./globals.css";
import { SiteChrome } from "@/components/site-chrome";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "England Landlord Register Checker (PRS Database 2027)",
    template: "%s | PRS Register Check",
  },
  description:
    "Check your England landlord register (PRS Database) regional deadline, pro-rated £65 fee, and 28-day update rules. Free UK tool, not GOV.UK.",
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body className="antialiased">
        <SiteChrome>{children}</SiteChrome>
        <script
          data-goatcounter="https://prsregistercheck.goatcounter.com/count"
          async
          src="https://gc.zgo.at/count.js"
        />
      </body>
    </html>
  );
}
