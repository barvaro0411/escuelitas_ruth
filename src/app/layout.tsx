import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import ScrollToTop from "@/components/ui/ScrollToTop";
import ScrollProgressBar from "@/components/ui/ScrollProgressBar";
import ScrollReveal from "@/components/ui/ScrollReveal";
import EnrollmentBar from "@/components/ui/EnrollmentBar";
import { Toaster } from "sonner";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import AnalyticsTracker from "@/components/analytics/AnalyticsTracker";
import JsonLd from "@/components/seo/JsonLd";
import { buildSchoolJsonLd, siteConfig } from "@/lib/site";
import { getSeasonalThemeBootstrapScript } from "@/lib/seasonal-theme";
import FiestasPatriasPageCta from "@/components/seasonal/FiestasPatriasPageCta";
import FiestasPatriasMode from "@/components/seasonal/FiestasPatriasMode";
import FiestasPatriasFallingDecorations from "@/components/seasonal/FiestasPatriasFallingDecorations";
import ChristmasMode from "@/components/seasonal/ChristmasMode";
import ChristmasFallingSnow from "@/components/seasonal/ChristmasFallingSnow";
import ChristmasPageCta from "@/components/seasonal/ChristmasPageCta";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

// Fredoka: redondeada, cálida y legible; conecta con el espíritu cercano del
// logo de Escuelitas Ruth manteniendo orden y nitidez en titulares.
const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    template: "%s | Escuela de Lenguaje Ruth",
    default: "Escuela de Lenguaje Ruth | Consulta cupos 2027 en Conchalí",
  },
  description:
    "Consulta cupos 2027 en Escuela de Lenguaje Ruth, Conchalí. Educación gratuita, evaluación fonoaudiológica sin costo y apoyo especializado para niños con TEL.",
  keywords: [
    "matrículas 2027 escuela de lenguaje",
    "escuela de lenguaje Conchalí",
    "TEL",
    "Santiago norte",
    "educación preescolar gratuita",
    "fonoaudiología infantil",
    "colegio para niños con TEL",
    "apoyo de lenguaje infantil",
    "escuela de lenguaje para prekínder",
    "evaluación fonoaudiológica gratuita",
  ],
  authors: [{ name: "Escuelitas Ruth" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Escuela de Lenguaje Ruth | Consulta cupos 2027 en Conchalí",
    description:
      "Educación gratuita, evaluación fonoaudiológica sin costo y acompañamiento especializado para niños con TEL.",
    url: siteConfig.url,
    siteName: "Escuela de Lenguaje Ruth",
    locale: "es_CL",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Equipo educativo de la Escuela de Lenguaje Ruth en Conchalí",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Escuela de Lenguaje Ruth | Matrículas 2027",
    description:
      "Educación gratuita y evaluación fonoaudiológica sin costo en Conchalí.",
    images: ["/og-image.jpg"],
  },
};

// Marca que hay JavaScript para que el revelado al hacer scroll pueda partir
// oculto. Si el bundle no llega, retira la clase y el contenido queda visible:
// sin JS nunca hay secciones en blanco.
const REVEAL_BOOTSTRAP = `(function(){var d=document.documentElement;d.classList.add("js");setTimeout(function(){if(!d.hasAttribute("data-reveal-ready"))d.classList.remove("js")},2500)})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schoolJsonLd = buildSchoolJsonLd();

  return (
    <html
      lang="es-CL"
      className="scroll-smooth"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Un único script de arranque para lo que debe decidirse antes del
            primer pintado: el tema de temporada y el revelado al hacer scroll.
            Van juntos a propósito; dos etiquetas <script> duplicaban el aviso
            de React en desarrollo sin ganar nada. */}
        <script
          id="app-bootstrap"
          dangerouslySetInnerHTML={{
            __html: `${REVEAL_BOOTSTRAP};${getSeasonalThemeBootstrapScript()}`,
          }}
        />
      </head>
      <body
        className={`${nunito.variable} ${fredoka.variable} antialiased`}
      >
        <JsonLd data={schoolJsonLd} />
        <a
          href="#main-content"
          className="sr-only fixed left-4 top-4 z-[100] rounded-xl bg-surface px-4 py-3 font-semibold text-primary focus:not-sr-only"
        >
          Saltar al contenido principal
        </a>
        <Toaster position="top-center" richColors />
        <ScrollProgressBar />
        <ScrollReveal />
        <Header />
        <FiestasPatriasMode>
          <FiestasPatriasFallingDecorations />
        </FiestasPatriasMode>
        <ChristmasMode>
          <ChristmasFallingSnow />
        </ChristmasMode>
        <main id="main-content" className="min-h-screen" tabIndex={-1}>
          {children}
          <FiestasPatriasPageCta />
          <ChristmasPageCta />
        </main>
        <Footer />
        <ScrollToTop />
        <WhatsAppButton />
        <EnrollmentBar />
        <AnalyticsTracker />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
