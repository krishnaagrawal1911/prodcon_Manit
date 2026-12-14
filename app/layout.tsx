import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { PortalProvider } from "@/lib/portal-context";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GlobalSearchModal } from "@/components/GlobalSearchModal";
import { AiMentorWidget } from "@/components/AiMentorWidget";
import {
  CaseStudyModal,
  EventRegisterModal,
  SendQueryModal,
} from "@/components/Modals";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "ProdCon MANIT | Product Management & Consulting Club • NIT Bhopal",
  description:
    "Official learning, roadmap, case study, and AI mentorship hub for ProdCon — the Product Management & Consulting Club at MANIT Bhopal.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('prodcon_theme');if(t==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans antialiased selection:bg-gold-400 selection:text-plum-950">
        <PortalProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <GlobalSearchModal />
          <AiMentorWidget />
          <CaseStudyModal />
          <EventRegisterModal />
          <SendQueryModal />
        </PortalProvider>
      </body>
    </html>
  );
}
