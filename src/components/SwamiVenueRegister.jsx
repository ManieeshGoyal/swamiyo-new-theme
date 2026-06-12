import React from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone } from "lucide-react";
import { IMAGES, CASHFREE_URL } from "@/content";
import { SacredDivider, MandalaOrnament, OmSymbol } from "@/components/Ornaments";

export const AboutSwami = () => (
  <section
    id="swami"
    data-testid="swami-section"
    className="relative py-20 md:py-28 px-5 md:px-8"
  >
    <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="md:col-span-5 relative"
      >
        <div className="relative aspect-[4/5] max-w-sm mx-auto">
          <div className="absolute -inset-4 mandala-bg rounded-full blur-2xl" />
          <div className="absolute inset-0 rounded-[24px] overflow-hidden border-[3px] border-[#C5A059] shadow-[0_30px_60px_-25px_rgba(115,23,18,0.45)]">
            <img
              src={IMAGES.swami}
              alt="Swami Yo - Swami Yogeshwarananda Giri"
              className="w-full h-full object-cover"
              data-testid="swami-portrait"
            />
          </div>
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-[#FFFDF7] border border-[#E8D8A6] px-5 py-2 rounded-full shadow-md flex items-center gap-2 whitespace-nowrap">
            <OmSymbol size={16} className="text-[#C85507]" />
            <span className="font-english-serif italic text-sm text-[#731712]">
              Swami Yo · स्वामी यो
            </span>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="md:col-span-7"
      >
        <SacredDivider className="!justify-start" />
        <h2
          data-testid="swami-heading-hindi"
          className="mt-4 font-hindi text-3xl md:text-5xl text-[#731712] sacred-text-shadow"
        >
          स्वामी यो के विषय में
        </h2>
        <p
          data-testid="swami-heading-english"
          className="mt-1 font-english-serif italic text-xl md:text-2xl text-[#9E7B36]"
        >
          About Swami Yo
        </p>

        <div className="mt-7 space-y-5">
          <p
            data-testid="swami-bio-hindi"
            className="font-hindi text-[16px] text-[#2D2422] leading-loose"
          >
            स्वामी यो (स्वामी योगेश्वरानंद गिरि) सनातन ज्ञान, भक्ति, ध्यान, मंत्र साधना एवं आध्यात्मिक जागरण के प्रसार हेतु समर्पित एक आध्यात्मिक मार्गदर्शक हैं।
          </p>
          <p
            data-testid="swami-bio-english"
            className="font-english-serif italic text-[17px] text-[#5C4D49] leading-relaxed"
          >
            Swami Yo (Swami Yogeshwarananda Giri) is a spiritual guide dedicated
            to spreading Sanatan wisdom, devotion, meditation, mantra sadhana,
            and spiritual awareness among modern seekers.
          </p>
          <p
            data-testid="swami-bio-hindi-2"
            className="font-hindi text-[15.5px] text-[#5C4D49] leading-loose"
          >
            सत्संग, साधना एवं आध्यात्मिक शिक्षाओं के माध्यम से स्वामी यो साधकों को आंतरिक शांति, अनुशासन एवं दिव्य चेतना से जोड़ने का कार्य कर रहे हैं।
          </p>
          <p
            data-testid="swami-bio-english-2"
            className="font-body text-[15px] text-[#5C4D49] leading-relaxed"
          >
            Through satsang, spiritual teachings, and sacred practices, Swami Yo
            inspires individuals to reconnect with inner peace, discipline, and
            divine consciousness.
          </p>
        </div>
      </motion.div>
    </div>
  </section>
);

export const Venue = () => (
  <section
    id="venue"
    data-testid="venue-section"
    className="relative py-20 md:py-28 px-5 md:px-8 bg-[#F9F4EB]/40 border-y border-[#E8D8A6]/60"
  >
    <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 items-center">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="md:col-span-6 order-2 md:order-1"
      >
        <SacredDivider className="!justify-start" />
        <h2
          data-testid="venue-heading-hindi"
          className="mt-4 font-hindi text-3xl md:text-5xl text-[#731712] sacred-text-shadow"
        >
          श्री त्रिपुर भैरव शक्ति पीठम्
        </h2>
        <p
          data-testid="venue-heading-english"
          className="mt-1 font-english-serif italic text-xl md:text-2xl text-[#9E7B36]"
        >
          Shri Tripur Bhairav Shakti Peetham
        </p>

        <div className="mt-6 flex items-start gap-3">
          <MapPin className="text-[#8B1E15] mt-1" size={20} />
          <div>
            <p
              data-testid="venue-address-hindi"
              className="font-hindi text-[16px] text-[#2D2422] leading-relaxed"
            >
              ठाकुर घर, महादेवनगर, मोगरावाड़ी, वलसाड – 396001
            </p>
            <p
              data-testid="venue-address-english"
              className="font-english-serif italic text-[15px] text-[#5C4D49] mt-1"
            >
              Thakur Ghar, Mahadevnagar, Mograwadi, Valsad – 396001
            </p>
          </div>
        </div>

        <div className="mt-8 p-6 rounded-2xl bg-[#FFFDF7] border border-[#E8D8A6]">
          <p
            data-testid="venue-description-hindi"
            className="font-hindi text-[15.5px] text-[#2D2422] leading-loose"
          >
            ध्यान, भक्ति, मौन एवं आध्यात्मिक साधना हेतु निर्मित दिव्य एवं शांत वातावरण।
          </p>
          <p
            data-testid="venue-description-english"
            className="font-english-serif italic text-[14.5px] text-[#5C4D49] mt-2 leading-relaxed"
          >
            A peaceful spiritual environment designed for meditation, devotion,
            silence, and sacred practices amidst divine vibrations.
          </p>
        </div>

        <a
          href="https://maps.google.com/?q=Shri+Tripur+Bhairav+Shakti+Peetham+Valsad+Gujarat"
          target="_blank"
          rel="noopener noreferrer"
          data-testid="venue-map-link"
          className="mt-6 inline-flex items-center gap-2 btn-outline-gold px-5 py-2.5 rounded-full font-english-serif text-sm uppercase tracking-[0.18em]"
        >
          <MapPin size={15} /> Open in Maps
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="md:col-span-6 order-1 md:order-2"
      >
        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border-[3px] border-[#C5A059] shadow-[0_30px_60px_-25px_rgba(115,23,18,0.4)]">
          <img
            src={IMAGES.venue}
            alt="Shri Tripur Bhairav Shakti Peetham"
            className="w-full h-full object-cover"
            data-testid="venue-image"
          />
        </div>
      </motion.div>
    </div>
  </section>
);

export const Registration = () => (
  <section
    id="register"
    data-testid="registration-section"
    className="relative py-20 md:py-28 px-5 md:px-8 overflow-hidden"
  >
    <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
      <MandalaOrnament className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#731712]" size={600} />
    </div>
    <div className="relative max-w-3xl mx-auto text-center">
      <SacredDivider />
      <h2
        data-testid="registration-heading-hindi"
        className="mt-4 font-hindi text-3xl md:text-5xl text-[#731712] sacred-text-shadow"
      >
        अपनी सीट सुरक्षित करें
      </h2>
      <p
        data-testid="registration-heading-english"
        className="mt-1 font-english-serif italic text-xl md:text-2xl text-[#9E7B36]"
      >
        Reserve Your Spot
      </p>

      <p
        data-testid="registration-description"
        className="mt-6 font-body text-[16px] text-[#5C4D49] max-w-xl mx-auto leading-relaxed"
      >
        Complete your registration & sacred contribution securely. Provide your
        details — Name, Mobile, Email, City, Number of Participants and
        Accommodation preference — on the next page.
        <span className="block font-hindi text-[#2D2422] mt-3 leading-loose">
          अगले पृष्ठ पर अपना नाम, मोबाइल, ईमेल, शहर, प्रतिभागियों की संख्या एवं आवास संबंधी विवरण दर्ज करें।
        </span>
      </p>

      {/* <a
        href={CASHFREE_URL}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="registration-cta-button"
        className="mt-9 btn-saffron font-english-serif uppercase tracking-[0.22em] text-sm md:text-base px-9 py-4 rounded-full inline-flex items-center gap-3"
      >
        <OmSymbol size={18} />
        Register & Contribute · पंजीकरण एवं योगदान करें
      </a> */}

        <a
                  href="#"
                  className="hidden md:inline-flex items-center gap-2 bg-gray-700/40 text-black cursor-not-allowed font-english-serif text-sm uppercase tracking-[0.18em] px-5 py-2.5 rounded-full border border-gray-600"
                >
                  <OmSymbol size={16} />
                  NON-AC Rooms • Sold Out
                </a>

      <div
        data-testid="registration-urgency"
        className="mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFFDF7] border border-[#C5A059]"
      >
        <span className="w-2 h-2 rounded-full bg-[#8B1E15] animate-pulse" />
        <p className="font-english-serif italic text-[13.5px] text-[#731712]">
          Limited seats available — early registration is recommended ·{" "}
          <span className="font-hindi not-italic">सीमित सीटें उपलब्ध</span>
        </p>
      </div>
    </div>
  </section>
);

export const Contact = () => (
  <section
    id="contact"
    data-testid="contact-section"
    className="relative py-20 md:py-28 px-5 md:px-8 bg-[#F9F4EB]/40 border-y border-[#E8D8A6]/60"
  >
    <div className="max-w-4xl mx-auto text-center">
      <SacredDivider />
      <h2
        data-testid="contact-heading-hindi"
        className="mt-4 font-hindi text-3xl md:text-5xl text-[#731712] sacred-text-shadow"
      >
        शो एवं सेमिनार हेतु संपर्क करें
      </h2>
      <p
        data-testid="contact-heading-english"
        className="mt-1 font-english-serif italic text-xl md:text-2xl text-[#9E7B36]"
      >
        For Shows & Seminars Contact Us
      </p>

      <div className="mt-10 grid sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
        <a
          href="mailto:Contact@SwamiYo.in"
          data-testid="contact-email-link"
          className="group p-6 rounded-2xl bg-[#FFFDF7] border border-[#E8D8A6] hover:border-[#C5A059] transition-all hover:shadow-[0_18px_40px_-25px_rgba(115,23,18,0.3)] flex items-center gap-4"
        >
          <div className="w-12 h-12 rounded-full bg-[#F9F4EB] border border-[#E8D8A6] flex items-center justify-center text-[#C85507]">
            <Mail size={20} />
          </div>
          <div className="text-left">
            <p className="font-english-serif text-[11px] tracking-[0.3em] uppercase text-[#9E7B36]">
              Email
            </p>
            <p className="font-body text-[15px] text-[#2D2422] mt-0.5">
              Contact@SwamiYo.in
            </p>
          </div>
        </a>

        <a
          href="tel:+919664003370"
          data-testid="contact-phone-link"
          className="group p-6 rounded-2xl bg-[#FFFDF7] border border-[#E8D8A6] hover:border-[#C5A059] transition-all hover:shadow-[0_18px_40px_-25px_rgba(115,23,18,0.3)] flex items-center gap-4"
        >
          <div className="w-12 h-12 rounded-full bg-[#F9F4EB] border border-[#E8D8A6] flex items-center justify-center text-[#C85507]">
            <Phone size={20} />
          </div>
          <div className="text-left">
            <p className="font-english-serif text-[11px] tracking-[0.3em] uppercase text-[#9E7B36]">
              Phone
            </p>
            <p className="font-body text-[15px] text-[#2D2422] mt-0.5">
              +91 96640 03370
            </p>
          </div>
        </a>
      </div>
    </div>
  </section>
);
