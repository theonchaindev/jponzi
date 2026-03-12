import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "J.Ponzi — JPMorgan Yields, On-Chain",
  description: "Dev fees converted to USDC, deployed into tokenized JPMorgan stocks via Ondo Finance, and distributed back to holders.",
  openGraph: {
    title: "J.Ponzi — JPMorgan Yields, On-Chain",
    description: "Dev fees converted to USDC, deployed into tokenized JPMorgan stocks via Ondo Finance, and distributed back to holders.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "J.Ponzi — JPMorgan Yields, On-Chain",
    description: "Dev fees converted to USDC, deployed into tokenized JPMorgan stocks via Ondo Finance, and distributed back to holders.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
