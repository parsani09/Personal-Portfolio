import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "Irshad Parsani — Full Stack Developer",
  description:
    "Irshad Parsani builds thoughtful frontend experiences and modern full stack applications.",
  applicationName: "Irshad Parsani Portfolio",
  openGraph: {
    title: "Irshad Parsani — Full Stack Developer",
    description:
      "Building digital experiences that make an impact.",
    type: "website",
    images: ["/images/og-card.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Irshad Parsani — Full Stack Developer",
    description:
      "Building digital experiences that make an impact.",
    images: ["/images/og-card.svg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#09090d",
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
