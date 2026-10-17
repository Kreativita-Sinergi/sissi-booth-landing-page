import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Audience } from "@/components/sections/Audience";
import { Comparison } from "@/components/sections/Comparison";
import { Contact } from "@/components/sections/Contact";
import { Dashboard } from "@/components/sections/Dashboard";
import { Editors } from "@/components/sections/Editors";
import { Faq } from "@/components/sections/Faq";
import { Features } from "@/components/sections/Features";
import { Hardware } from "@/components/sections/Hardware";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Marquee } from "@/components/sections/Marquee";
import { Modes } from "@/components/sections/Modes";
import { Offline } from "@/components/sections/Offline";
import { Plans } from "@/components/sections/Plans";
import { Selling } from "@/components/sections/Selling";
import { TemplateGallery } from "@/components/sections/TemplateGallery";
import { ThemeGallery } from "@/components/sections/ThemeGallery";
import { Ways } from "@/components/sections/Ways";
import { homeJsonLd, JsonLd } from "@/lib/seo";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Landing page Sissi Booth (redesain 2026-10-17): fleksibilitas tampilan dulu, lalu cara kerja, jualan, perangkat. */
export default function Home() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <ThemeGallery />
        <TemplateGallery />
        <Ways />
        <Editors />
        <HowItWorks />
        <Features />
        <Selling />
        <Modes />
        <Hardware />
        <Offline />
        <Dashboard />
        <Comparison />
        <Plans />
        <Audience />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
