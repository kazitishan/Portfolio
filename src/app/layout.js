import { Inter } from 'next/font/google';
import "./globals.css";
import NavBar from "@/components/NavBar";
import Footer from '@/components/Footer';
import { Analytics } from "@vercel/analytics/next"
import info from "@/data/info.json";

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata = {
  metadataBase: new URL(info.links.site),
  title: info.profile.name,
  description: "Computer Science student at Stevens Institute of Technology focused on web development, automation, and data-driven projects.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="antialiased min-h-screen flex flex-col">
        <NavBar/>
        <div className="w-full max-w-3xl mx-auto px-6 py-10 flex-1">
          {children}
        </div>
        <Footer/>
        <Analytics />
      </body>
    </html>
  );
}
