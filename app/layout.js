import "./globals.css";
import Header from "@/components/Header";
import Marquee from "@/components/Marquee";
import Footer from "@/components/Footer";

export const metadata = {
  title: "PHAYO — un site, tous les services",
  description: "Plateforme qui met en relation clients et acteurs : services, articles et bien plus.",
  // Balise de vérification AdSense (apparaît dans le <head>)
  other: { "google-adsense-account": "ca-pub-9390966977716700" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        {/* Balise <script> classique : elle est écrite directement dans le HTML du <head>
            de toutes les pages, donc Google la voit tout de suite. */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9390966977716700"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body>
        <Header />
        <Marquee />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
