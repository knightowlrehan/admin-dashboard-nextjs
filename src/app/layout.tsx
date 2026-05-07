import "./globals.css";
import { Josefin_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";

const josefin = Josefin_Sans({ subsets: ["latin"] });

export const metadata = {
  title: "KnightOwl Admin",
  description: "Admin dashboard for KnightOwl",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={josefin.className}>
      <body>
        <Navbar />
        <main className="max-w-7xl mx-auto px-6 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
