import React from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Phone, Flame } from "lucide-react";
import { CASHFREE_URL, IMAGES } from "@/content";
import { MandalaOrnament, OmSymbol } from "@/components/Ornaments";

const swamiyo_hero = "./images/swamiyo-main.jpeg";

const Hero = () => {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="flex-wrap md:flex-nowrap flex min-h-[100vh] pt-28 pb-20 overflow-hidden"
    >
      {/* Decorative mandalas */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
        <MandalaOrnament
          className="absolute -top-24 -left-28 text-[#9E7B36]"
          size={460}
        />
        <MandalaOrnament
          className="absolute -bottom-32 -right-32 text-[#8B1E15]"
          size={500}
        />
      </div>

      <div className=" flex flex-wrap md:relative max-w-8xl mx-auto px-5 md:px-8 gap-12 lg:gap-10 items-center">
        {/* Right composite imagery */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.25 }}
          className="hidden lg:block lg:col-span-5 relative"
        >
          <div className="relative max-w-md mx-auto">
            <div className="absolute -inset-8 mandala-bg rounded-full blur-3xl" />

            {/* Main Vishnu card */}
            <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden border-[3px] border-[#C5A059] shadow-[0_30px_70px_-25px_rgba(115,23,18,0.5)]">
              <img
                src={swamiyo_hero}
                alt="Vishnu Vishvarupa"
                className="w-full h-full object-cover"
                data-testid="hero-vishnu-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#731712]/40 via-transparent to-transparent" />

              {/* Floating chip top */}
              <div className="absolute top-4 left-4 right-4  justify-between hidden items-start">
                <div className="bg-[#FFFDF7]/95 backdrop-blur-sm border border-[#E8D8A6] px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
                  <OmSymbol size={14} className="text-[#C85507]" />
                  <span className="font-english-serif italic text-[12px] text-[#731712] whitespace-nowrap">
                    Vishnu Sahasranam
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Swami portrait card - overlapping bottom-left */}
            <a
              href="#swami"
              data-testid="hero-swami-portrait-card"
              className="absolute -bottom-6 -left-4 hidden sm:-left-8 md:-left-10 w-32 h-40 sm:w-36 sm:h-44 rounded-2xl overflow-hidden border-[3px] border-[#C5A059] shadow-[0_18px_40px_-12px_rgba(115,23,18,0.45)] bg-[#FFFDF7] group transition-transform hover:scale-105"
            >
              <img
                src={IMAGES.swami}
                alt="Swami Yo - Swami Yogeshwarananda Giri"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#731712]/85 via-[#731712]/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-2 text-center">
                <p className="font-english-serif italic text-[11px] text-[#FFFDF7] tracking-wide leading-tight">
                  Swami Yo
                </p>
                <p className="font-hindi text-[11px] text-[#E8D8A6] leading-tight">
                  स्वामी यो
                </p>
              </div>
            </a>

            {/* Floating event badge - bottom right */}
            <div className="absolute hidden -bottom-3 right-2 sm:right-4 bg-gradient-to-br from-[#8B1E15] to-[#731712] text-[#FFFDF7] px-4 py-2.5 rounded-xl border border-[#C5A059] shadow-lg text-center min-w-[72px]">
              <p className="font-english-serif text-[10px] uppercase tracking-[0.2em] text-[#E8D8A6]">
                June
              </p>
              <p className="font-english-display text-[22px] leading-none mt-0.5 font-medium">
                13—14
              </p>
              <p className="font-english-serif text-[10px] text-[#E8D8A6] mt-0.5">
                2026
              </p>
            </div>
          </div>
        </motion.div>

        {/* middle text */}
        <div className="lg:col-span-7 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex  items-center gap-2 px-4 py-1.5 rounded-full border border-[#E8D8A6] bg-[#FFFDF7]/70 backdrop-blur-sm text-[#9E7B36]"
            data-testid="hero-eyebrow"
          >
            <Flame size={14} className="diya-flicker text-[#D95C14]" />
            <span className="font-english-serif text-[11px] tracking-[0.34em] uppercase">
              Aadhik Maas Samapan • अधिक मास समापन
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            data-testid="hero-heading-hindi"
            className="mt-7 font-hindi text-[36px] sm:text-[48px] lg:text-[60px] leading-[1.1] text-[#731712] sacred-text-shadow font-medium"
          >
            अधिक मास समापन अनुष्ठान
            <span className="block text-[#C85507] mt-1.5 text-[26px] sm:text-[34px] lg:text-[42px] font-normal">
              विष्णु सहस्रनाम हवन एवं साधना
            </span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            data-testid="hero-heading-english"
            className="mt-5 font-english-display text-[26px] sm:text-[34px] lg:text-[42px] text-[#2D2422] leading-[1.1] tracking-[-0.02em]"
          >
            Aadhik Maas Samapan Anushthan
            <span className="block text-[#5C4D49] text-[19px] sm:text-[22px] lg:text-[26px] mt-1.5 font-light italic">
              Vishnu Sahasranam Havan &amp; Sadhana
            </span>
          </motion.h2>

          {/* Sub-heading - Swami */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-8 flex-col md:flex-row flex items-center gap-4 max-w-xl"
          >
            <a
              href="#swami"
              data-testid="hero-swami-avatar"
              className="shrink-0 aspect-square w-full md:w-14 md:h-14 rounded-full border-2 border-[#C5A059] overflow-hidden shadow-[0_6px_18px_-6px_rgba(115,23,18,0.4)] hover:scale-105 transition-transform"
            >
              <img
                src={swamiyo_hero}
                alt="Swami Yo"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </a>
            <div className="border-l-2 border-[#E8D8A6] pl-4">
              <p
                className="font-hindi text-[15px] sm:text-base text-[#2D2422] leading-snug"
                data-testid="hero-guidance-hindi"
              >
                स्वामी यो (स्वामी योगेश्वरानंद गिरि) के दिव्य मार्गदर्शन में
              </p>
              <p
                className="font-english-serif italic text-[13px] sm:text-[14px] text-[#5C4D49] mt-0.5"
                data-testid="hero-guidance-english"
              >
                Personally guided by Swami Yo (Swami Yogeshwarananda Giri)
              </p>
            </div>
          </motion.div>

          {/* Event facts */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-7 grid sm:grid-cols-2 gap-3 max-w-2xl"
          >
            <div
              data-testid="hero-event-date"
              className="flex items-start gap-3 p-4 rounded-xl bg-[#FFFDF7]/80 border border-[#E8D8A6] backdrop-blur-sm hover:border-[#C5A059] transition-colors"
            >
              <Calendar className="text-[#8B1E15] mt-0.5 shrink-0" size={19} />
              <div className="min-w-0">
                <p className="font-english-serif text-[11px] tracking-[0.22em] uppercase text-[#9E7B36]">
                  Dates
                </p>
                <p className="font-english-display text-[16px] font-medium text-[#2D2422] mt-0.5">
                  13-14 June 2026 (Saturday & Sunday)
                </p>
                <p className="font-hindi text-[12.5px] text-[#5C4D49] mt-0.5">
                  13-14 जून 2026 (शनिवार & रविवार)
                </p>
              </div>
            </div>
            <div
              data-testid="hero-event-venue"
              className="flex items-start gap-3 p-4 rounded-xl bg-[#FFFDF7]/80 border border-[#E8D8A6] backdrop-blur-sm hover:border-[#C5A059] transition-colors"
            >
              <MapPin className="text-[#8B1E15] mt-0.5 shrink-0" size={19} />
              <div className="min-w-0">
                <p className="font-english-serif text-[11px] tracking-[0.22em] uppercase text-[#9E7B36]">
                  Venue
                </p>
                <p className="font-english-display text-[15px] font-medium text-[#2D2422] mt-0.5 leading-tight">
                  Shri Tripur Bhairav Shakti Peetham
                </p>
                <p className="font-hindi text-[12.5px] text-[#5C4D49] mt-0.5">
                  वलसाड, गुजरात
                </p>
              </div>
            </div>
          </motion.div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            data-testid="hero-description"
            className="mt-7 max-w-2xl"
          >
            <p className="font-body text-[15.5px] leading-[1.75] text-[#5C4D49]">
              Experience the sacred power of Vishnu Sahasranam through divine
              sadhana, havan, meditation, silence, and spiritual guidance in the
              auspicious period of Aadhik Maas Samapan.
            </p>
            <p className="font-hindi text-[15px] text-[#2D2422] leading-loose mt-3">
              अधिक मास समापन के पावन अवसर पर विष्णु सहस्रनाम की दिव्य साधना,
              हवन, ध्यान, मौन एवं आध्यात्मिक मार्गदर्शन का अनुभव करें।
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <div className="flex gap-1">
              <a
                href="#"
                className="hidden md:inline-flex items-center gap-2 bg-gray-700/40 text-black cursor-not-allowed font-english-serif text-sm uppercase tracking-[0.18em] px-5 py-2.5 rounded-full border border-gray-600"
              >
                <OmSymbol size={16} />
                AC Rooms • Sold Out
              </a>
                 <a
                href="#"
                className="hidden md:inline-flex items-center gap-2 bg-gray-700/40 text-black cursor-not-allowed font-english-serif text-sm uppercase tracking-[0.18em] px-5 py-2.5 rounded-full border border-gray-600"
              >
                <OmSymbol size={16} />
               NON-AC Rooms • Sold Out
              </a>
              {/* <a
                href={CASHFREE_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="navbar-register-button"
                className="hidden md:inline-flex items-center gap-2 btn-saffron font-english-serif text-sm uppercase tracking-[0.18em] px-6 py-2.5 rounded-full animate-pulse"
              >
                <OmSymbol size={16} />
                Reserve Non-AC Stay
              </a> */}
            </div>
            <a
              href="#schedule"
              data-testid="hero-schedule-button"
              className="btn-outline-gold font-english-serif uppercase tracking-[0.18em] text-[13px] px-7 py-3.5 rounded-full inline-flex items-center gap-2 font-medium"
            >
              <Calendar size={14} /> View Schedule
            </a>
            <a
              href="#contact"
              data-testid="hero-contact-button"
              className="btn-outline-gold font-english-serif uppercase tracking-[0.18em] text-[13px] px-7 py-3.5 rounded-full inline-flex items-center gap-2 font-medium"
            >
              <Phone size={14} /> Contact
            </a>
          </motion.div>
        </div>

        {/* left composite imagery */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.25 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative max-w-md mx-auto">
            <div className="absolute -inset-8 mandala-bg rounded-full blur-3xl" />

            {/* Main Vishnu card */}
            <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden border-[3px] border-[#C5A059] shadow-[0_30px_70px_-25px_rgba(115,23,18,0.5)]">
              <img
                src={IMAGES.vishnu}
                alt="Vishnu Vishvarupa"
                className="w-full h-full object-cover"
                data-testid="hero-vishnu-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#731712]/40 via-transparent to-transparent" />

              {/* Floating chip top */}
              <div className="absolute top-4 left-4 right-4  justify-between hidden items-start">
                <div className="bg-[#FFFDF7]/95 backdrop-blur-sm border border-[#E8D8A6] px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
                  <OmSymbol size={14} className="text-[#C85507]" />
                  <span className="font-english-serif italic text-[12px] text-[#731712] whitespace-nowrap">
                    Vishnu Sahasranam
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Swami portrait card - overlapping bottom-left */}
            <a
              href="#swami"
              data-testid="hero-swami-portrait-card"
              className="absolute -bottom-6 -left-4 hidden sm:-left-8 md:-left-10 w-32 h-40 sm:w-36 sm:h-44 rounded-2xl overflow-hidden border-[3px] border-[#C5A059] shadow-[0_18px_40px_-12px_rgba(115,23,18,0.45)] bg-[#FFFDF7] group transition-transform hover:scale-105"
            >
              <img
                src={IMAGES.swami}
                alt="Swami Yo - Swami Yogeshwarananda Giri"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#731712]/85 via-[#731712]/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-2 text-center">
                <p className="font-english-serif italic text-[11px] text-[#FFFDF7] tracking-wide leading-tight">
                  Swami Yo
                </p>
                <p className="font-hindi text-[11px] text-[#E8D8A6] leading-tight">
                  स्वामी यो
                </p>
              </div>
            </a>

            {/* Floating event badge - bottom right */}
            <div className="absolute hidden -bottom-3 right-2 sm:right-4 bg-gradient-to-br from-[#8B1E15] to-[#731712] text-[#FFFDF7] px-4 py-2.5 rounded-xl border border-[#C5A059] shadow-lg text-center min-w-[72px]">
              <p className="font-english-serif text-[10px] uppercase tracking-[0.2em] text-[#E8D8A6]">
                June
              </p>
              <p className="font-english-display text-[22px] leading-none mt-0.5 font-medium">
                13—14
              </p>
              <p className="font-english-serif text-[10px] text-[#E8D8A6] mt-0.5">
                2026
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
