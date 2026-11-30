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
     <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-P28D5ZQ9"></script>
     <script>
     window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     </script>

            {/* Balise <script> classique : elle est écrite directement dans le HTML du <head>
            de toutes les pages, donc Google la voit tout de suite. */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9390966977716700"
          crossOrigin="anonymous">
            </script>
             <script>!function(w,d,s,u,n,a,b){if(w[n])return;a=w[n]={q:[],t:+new Date,s:[],o:u,track:function(){a.q.push([+new Date].concat([].slice.call(arguments)))},setScope:function(){a.s=[].slice.call(arguments).filter(function(x){return typeof x==="string"});a.q.push([+new Date,"setScope"].concat(a.s))},scope:function(){var c=[].slice.call(arguments);return{track:function(){a.q.push([+new Date].concat([].slice.call(arguments)).concat([{__scope:c}]))}}}};b=d.createElement(s);b.async=1;b.src=u+"/s.js";d.getElementsByTagName(s)[0].parentNode.insertBefore(b,d.getElementsByTagName(s)[0])}(window,document,"script","https://t.whop.tw","whop");whop.setScope("biz_brLv2r3wwIwx4C");whop.track("page");</script>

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
