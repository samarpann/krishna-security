import type { Metadata } from "next";
import { Inter, Rubik } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Krishna Security & Placement Pvt. Ltd. | Since 2005 · Trusted Security",
  description:
    "Founded in 2005 by Late Sh. R. S. Tomar, Inspector, Delhi Police. PSARA-licensed Security Guard, Industrial, Residential, Bouncer, PSO, Event, Housekeeping & Manpower Placement services across Delhi NCR & Ghaziabad.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${rubik.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
