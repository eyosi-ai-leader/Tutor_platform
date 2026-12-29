import { Cormorant, Lato, Source_Code_Pro, Noto_Sans_Ethiopic, Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { LanguageProvider } from "@/components/layout/LanguageProvider";

const cormorant = Cormorant({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-cormorant" });
const lato = Lato({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-lato" });
const sourceCode = Source_Code_Pro({ subsets: ["latin"], weight: "500", variable: "--font-source-code" });
const ethiopic = Noto_Sans_Ethiopic({ subsets: ["ethiopic"], weight: ["400", "600"], variable: "--font-ethiopic" });
const arabic = Noto_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "600"], variable: "--font-arabic" });

export const metadata = {
  title: "Zema — Modern Luxury Language Mentorship",
};

export default function RootLayout({ children }) {
  const fonts = [cormorant, lato, sourceCode, ethiopic, arabic].map((f) => f.variable).join(" ");

  return (
    <html lang="en" dir="ltr" className={fonts}>
      <head>
        {/* Icons used by your HTML pages */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-light-surface font-body text-light-on-surface antialiased">
        <LanguageProvider>
          <Header />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
