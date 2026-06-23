import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "./components/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Demilade's Cuts | Best Barbershop in Abeokuta",
  description: "Clean cuts, sharp stye. Book your haircut online. Located at Challenge, Abeokuta.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
    >
      <body className="antialiased">
        <Navbar />

        {children}

        {/*Footer */}
        <footer className="bg-black text-white py-6 text-center">
          <p> &copy; 2026 Demilade's Cuts. All rights reserved. </p>
        </footer>
      </body>
    </html>
  );
}
