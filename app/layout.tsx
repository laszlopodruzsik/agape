import type { Metadata } from "next";

import "./globals.css";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Phone from "./components/phone";


export const metadata: Metadata = {
  title: "Agape",
  description: "Biztosítási tanácsadás, szerződéskötés",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu">
      <body>
        <Navbar/>
        {children}
        <Phone/>
        <Footer/>
      </body>
    </html>
  );
}
