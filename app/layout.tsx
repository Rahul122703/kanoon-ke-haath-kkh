import GoogleTranslateFix from "@/components/GoogleTranslateFix";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { getServerSession } from "next-auth";
import SessionProvider from "@/components/auth/SessionProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kanoon Ke Haath",
  description: "A multilingual legal blog",
  icons: {
    icon: "/resources/kkh_logo.png",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getServerSession();
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        
        {/* Include Google Translate Fix at the top of the body */}
        <GoogleTranslateFix />

        <SessionProvider session={session}>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
