'use client';

import Image from "next/image";
import Navbar from "./components/Navbar";
import StatsSection from "./components/Stats/StatsSection";
import TranscriptionServices from "./components/TranscriptionServices";
import TranslationServices from "./components/TranslationServices";
import WhoWeAre from "./components/WhoWeAre";
import OurApproachSection from "./components/ApproachSection";
import LogoMarque from "./components/LogoMarque";
import Testimonials from "./components/Testimonials";
import Faq from "./components/Faq";
import GlobalOperationsBanner from "./components/GlobalOperationBanner";
import FourStepProcess from "./components/FourStepProcess";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <section className="relative h-screen">
      <Image
        src="/hero.webp"
        className="absolute inset-0 w-full h-full object-cover"
        alt=""
        fill
      />

      <div className="absolute inset-0 bg-black/40" />

      <Navbar />

      <div className="relative z-10 h-full flex items-center justify-center pt-18 md:pt-30">
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-10">
          <div className="max-w-3xl">

            <h1 className="text-white text-5xl md:text-7xl xl:text-7xl leading-[0.95] font-light tracking-[-2px]">
              Human-Verified
              <br />
              <span className="bg-linear-to-r from-neutral-800  to-[#0C5B57] bg-clip-text text-transparent font-semibold">
                Transcription
              </span>
              <br />
              Accurate & Secure
              <br />
              Since 1999
            </h1>

            <p className="mt-10 max-w-2xl text-lg md:text-xl text-white/85 leading-relaxed">
              Trusted by legal, medical, and corporate teams for accurate,
              secure, and dependable transcription.
            </p>

            <div className="mt-12 flex flex-wrap items-center gap-5">

              <button className="h-14 px-8 rounded-full bg-[#0C5B57] text-white font-semibold hover:bg-[#084844] transition-all duration-300">
                START FOR FREE
              </button>

              <button className="h-14 px-8 rounded-full bg-[#F2CC66] text-[#222] font-semibold hover:bg-[#e7bf51] transition-all duration-300">
                SCHEDULE A CALL
              </button>

            </div>

          </div>
        </div>
      </div>

      <StatsSection />
      <TranscriptionServices />
      <TranslationServices />
      <WhoWeAre />
      <OurApproachSection />
      <LogoMarque />
      <Testimonials/>
      <Faq/>
      <GlobalOperationsBanner/>
      <FourStepProcess/>
      <Contact/>
      <Footer/>
    </section>
  );
}
