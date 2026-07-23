import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  const imageUrl = `${protocol}://${host}/og.png`;

  return {
    title: "Pogo Man — Double Jump",
    description:
      "A side-view 3D arcade game with two jumps per landing and oversized city traffic.",
    openGraph: {
      title: "Pogo Man",
      description: "Use two jumps per landing to clear oversized city traffic.",
      type: "website",
      images: [
        {
          url: imageUrl,
          width: 1376,
          height: 768,
          alt: "Pogo Man bouncing over downtown traffic",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Pogo Man",
      description: "Use two jumps per landing to clear oversized city traffic.",
      images: [imageUrl],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
