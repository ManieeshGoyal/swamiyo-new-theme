import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { Highlights, About, Includes } from "@/components/AboutSections";
import Schedule from "@/components/Schedule";
import OfflineDikshaSection from "@/components/MantraDiksha";
import {
  AboutSwami,
  Venue,
  Registration,
  Contact,
} from "@/components/SwamiVenueRegister";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import FooterSecondary from "@/components/FooterSecondary";

const Landing = () => {
  return (
    <main className="min-h-screen bg-[#FFFDF7] text-[#2D2422]">
      <Navbar />
      <Hero />
      <Highlights />
      <About />
      <Includes />
      <Schedule />
      <AboutSwami />
      <OfflineDikshaSection />
      <Venue />
      <Registration />
      <FAQ />
      <Contact />
      {/* <Footer /> */}
      <FooterSecondary />
      <FloatingContact />
    </main>
  );
};

export default Landing;
