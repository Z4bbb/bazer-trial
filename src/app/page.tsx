import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileCallBar } from "@/components/layout/MobileCallBar";
import { CallStrip } from "@/components/sections/CallStrip";
import { Estimate } from "@/components/sections/Estimate";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Services } from "@/components/sections/Services";
import { Why } from "@/components/sections/Why";

export default function Home() {
  return (
    // Bottom padding on phones reserves the height of the fixed call bar so it
    // never covers the end of the page.
    <div>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-[4px] focus:bg-iron focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-white focus:outline-[3px] focus:outline-offset-2 focus:outline-white"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <CallStrip />
        <Why />
        <HowItWorks />
        <Estimate />
      </main>
      <Footer />
      <MobileCallBar />
    </div>
  );
}
