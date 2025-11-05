import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Crazzy4 | Exclusive Ladies Bag Store",
  description:
    "Crazzy4 Exclusive Online Ladies Bag Store. Shop premium handbags with free home delivery and personalized WhatsApp ordering.",
  keywords: [
    "Crazzy4",
    "ladies bag store",
    "handbags",
    "online shopping",
    "free home delivery",
    "fashion accessories"
  ],
  openGraph: {
    title: "Crazzy4 Exclusive Ladies Bag Store",
    description:
      "Discover premium handbags, clutches, and totes with free home delivery. WhatsApp +91 8568963936 to order now!",
    url: "https://agentic-3c21733f.vercel.app",
    siteName: "Crazzy4",
    images: [
      {
        url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Crazzy4 Ladies Bag Collection"
      }
    ],
    locale: "en_IN",
    type: "website"
  },
  metadataBase: new URL("https://agentic-3c21733f.vercel.app")
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
