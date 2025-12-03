import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://productjoy.studio"),
  title: {
    default: "ProductJoy – Ship Real Products, Insanely Fast",
    template: "%s | ProductJoy"
  },
  description:
    "ProductJoy is your startup's all-in-one design, development, and marketing partner – crafting brands and driving growth at startup speed.",
  keywords: [
    "ProductJoy",
    "startup studio",
    "product design",
    "Next.js agency",
    "SaaS design",
    "growth marketing"
  ],
  openGraph: {
    title: "ProductJoy – Ship Real Products, Insanely Fast",
    description:
      "All-in-one design, development, and growth studio for fast-moving startups.",
    url: "https://productjoy.studio",
    siteName: "ProductJoy",
    type: "website",
    locale: "en_US"
  },
  twitter: {
    card: "summary_large_image",
    site: "@productjoy",
    creator: "@productjoy",
    title: "ProductJoy – Ship Real Products, Insanely Fast",
    description:
      "All-in-one design, development, and growth studio for fast-moving startups."
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-black">
      <body className="bg-black min-h-screen text-white selection:bg-pink-500/30 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}



