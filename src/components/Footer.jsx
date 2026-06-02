import React from "react";
import { IMAGES } from "@/content";
import { OmSymbol, SacredDivider } from "@/components/Ornaments";

const Footer = () => (
  <footer
    data-testid="site-footer"
    className="relative bg-[#2D2422] text-[#F9F4EB] pt-16 pb-8 px-5 md:px-8 overflow-hidden"
  >
    <div className="pointer-events-none absolute inset-0 opacity-[0.05]">
      <div className="absolute inset-0 mandala-bg" />
    </div>

    <div className="relative max-w-5xl mx-auto text-center">
      <div className="flex justify-center">
        <div className="bg-[#FFFDF7] rounded-full p-2">
          <img
            src={IMAGES.logo}
            alt="Swami Yo"
            className="h-14 w-auto"
            data-testid="footer-logo"
          />
        </div>
      </div>

      <SacredDivider className="!text-[#C5A059] mt-8" />

      <blockquote
        data-testid="footer-blessing-quote"
        className="mt-6 max-w-3xl mx-auto"
      >
        <p className="font-hindi text-[18px] md:text-[20px] text-[#E8D8A6] leading-loose">
          “विष्णु सहस्रनाम की दिव्य ऊर्जा आपके जीवन में शांति, संरक्षण एवं आध्यात्मिक जागरण का प्रकाश लाए।”
        </p>
        <p className="mt-3 font-english-serif italic text-[16px] md:text-[17px] text-[#F9F4EB]/80 leading-relaxed">
          “May the divine vibrations of Vishnu Sahasranam bring peace,
          protection, and spiritual awakening into your life.”
        </p>
      </blockquote>

      <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
        <a
          href="#about"
          data-testid="footer-link-about"
          className="font-english-serif text-[#E8D8A6] hover:text-[#FFFDF7] transition-colors"
        >
          About
        </a>
        <a
          href="#schedule"
          data-testid="footer-link-schedule"
          className="font-english-serif text-[#E8D8A6] hover:text-[#FFFDF7] transition-colors"
        >
          Schedule
        </a>
        <a
          href="#register"
          data-testid="footer-link-register"
          className="font-english-serif text-[#E8D8A6] hover:text-[#FFFDF7] transition-colors"
        >
          Register
        </a>
        <a
          href="#contact"
          data-testid="footer-link-contact"
          className="font-english-serif text-[#E8D8A6] hover:text-[#FFFDF7] transition-colors"
        >
          Contact
        </a>
      </div>

      <div className="mt-8 pt-6 border-t border-[#5C4D49]/60 flex flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-[#C5A059]">
          <OmSymbol size={16} />
          <span className="font-english-serif text-[12px] tracking-[0.32em] uppercase">
            Swami Yo Foundation
          </span>
          <OmSymbol size={16} />
        </div>
        <p
          data-testid="footer-copyright"
          className="text-[12.5px] text-[#F9F4EB]/60 font-body"
        >
          © 2026 Swami Yo Foundation. All Rights Reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
