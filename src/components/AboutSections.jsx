import React from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { HIGHLIGHTS, INCLUDES } from "@/content";
import { SacredDivider, MandalaOrnament } from "@/components/Ornaments";

const Icon = ({ name, ...props }) => {
  const Cmp = Icons[name] || Icons.Sparkles;
  return <Cmp {...props} />;
};

export const Highlights = () => (
  <section
    data-testid="highlights-section"
    className="relative py-16 md:py-20 px-5 md:px-8"
  >
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {HIGHLIGHTS.map((h, idx) => (
          <div
            key={idx}
            data-testid={`hero-highlight-${idx}`}
            className="group relative p-6 rounded-2xl bg-[#FFFDF7] border border-[#E8D8A6] hover:border-[#C5A059] transition-all hover:shadow-[0_18px_40px_-20px_rgba(115,23,18,0.25)] hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-full bg-[#F9F4EB] border border-[#E8D8A6] flex items-center justify-center text-[#C85507] mb-4 group-hover:bg-[#FFFDF7] transition-colors">
              <Icon name={h.icon} size={22} />
            </div>
            <p className="font-hindi text-[15px] text-[#2D2422] leading-relaxed">
              {h.hi}
            </p>
            <p className="font-english-serif italic text-[14px] text-[#5C4D49] mt-1">
              {h.en}
            </p>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);

export const About = () => (
  <section
    id="about"
    data-testid="about-section"
    className="relative py-20 md:py-28 px-5 md:px-8 bg-[#F9F4EB]/40 border-y border-[#E8D8A6]/60"
  >
    <div className="pointer-events-none absolute inset-0 opacity-[0.05]">
      <MandalaOrnament className="absolute top-10 right-10 text-[#731712]" size={280} />
    </div>
    <div className="relative max-w-5xl mx-auto text-center">
      <SacredDivider />
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mt-4 font-hindi text-3xl md:text-5xl text-[#731712] sacred-text-shadow"
        data-testid="about-heading-hindi"
      >
        अनुष्ठान के विषय में
      </motion.h2>
      <p
        className="mt-1 font-english-serif italic text-xl md:text-2xl text-[#9E7B36]"
        data-testid="about-heading-english"
      >
        About the Anushthan
      </p>

      <div className="mt-10 grid md:grid-cols-2 gap-10 text-left">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          data-testid="about-paragraph-hindi"
          className="p-7 rounded-2xl bg-[#FFFDF7] border border-[#E8D8A6] shadow-[0_10px_30px_-20px_rgba(115,23,18,0.2)]"
        >
          <p className="font-hindi text-[16px] text-[#2D2422] leading-loose">
            अधिक मास समापन के पावन अवसर पर विष्णु सहस्रनाम की दिव्य ऊर्जा को समर्पित इस विशेष आध्यात्मिक अनुष्ठान में आपका स्वागत है।
          </p>
          <p className="font-hindi text-[15.5px] text-[#5C4D49] leading-loose mt-3">
            स्वामी यो के दिव्य मार्गदर्शन में यह अनुष्ठान उन साधकों के लिए है जो भक्ति, ध्यान, मंत्र शक्ति, मौन, आध्यात्मिक साधना एवं आंतरिक जागरण का अनुभव करना चाहते हैं।
          </p>
          <p className="font-hindi text-[15.5px] text-[#5C4D49] leading-loose mt-3">
            यह केवल एक कार्यक्रम नहीं, बल्कि सांसारिक व्यस्तताओं से दूर होकर दिव्य चेतना से जुड़ने का एक पावन अवसर है।
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          data-testid="about-paragraph-english"
          className="p-7 rounded-2xl bg-[#FFFDF7] border border-[#E8D8A6] shadow-[0_10px_30px_-20px_rgba(115,23,18,0.2)]"
        >
          <p className="font-english-serif text-[17px] italic text-[#2D2422] leading-relaxed">
            On the sacred occasion of Aadhik Maas Samapan, join us for a divine
            spiritual gathering dedicated to the powerful vibrations of Vishnu
            Sahasranam.
          </p>
          <p className="font-body text-[15px] text-[#5C4D49] leading-relaxed mt-3">
            Under the guidance of Swami Yo, this retreat is designed for seekers
            who wish to experience devotion, meditation, mantra shakti, silence,
            sacred rituals, and deeper spiritual awareness.
          </p>
          <p className="font-body text-[15px] text-[#5C4D49] leading-relaxed mt-3">
            This spiritual retreat is not just an event — it is an opportunity to
            disconnect from worldly noise and reconnect with divine consciousness
            through Sanatan practices.
          </p>
        </motion.div>
      </div>
    </div>
  </section>
);

export const Includes = () => (
  <section
    id="includes"
    data-testid="includes-section"
    className="relative py-20 md:py-28 px-5 md:px-8"
  >
    <div className="max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto">
        <SacredDivider />
        <h2
          data-testid="includes-heading-hindi"
          className="mt-4 font-hindi text-3xl md:text-5xl text-[#731712] sacred-text-shadow"
        >
          अनुष्ठान में सम्मिलित
        </h2>
        <p
          data-testid="includes-heading-english"
          className="mt-1 font-english-serif italic text-xl md:text-2xl text-[#9E7B36]"
        >
          Retreat Includes
        </p>
      </div>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {INCLUDES.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
            data-testid={`includes-card-${idx}`}
            className={`group p-6 rounded-2xl border bg-gradient-to-br from-[#FFFDF7] to-[#F9F4EB] border-[#E8D8A6] hover:border-[#C5A059] hover:shadow-[0_14px_36px_-22px_rgba(115,23,18,0.3)] transition-all hover:-translate-y-1 ${
              idx === 0 || idx === 5 ? "lg:row-span-1" : ""
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="shrink-0 w-11 h-11 rounded-xl bg-[#FFFDF7] border border-[#E8D8A6] flex items-center justify-center text-[#C85507]">
                <Icon name={item.icon} size={20} />
              </div>
              <div>
                <p className="font-hindi text-[15.5px] text-[#2D2422] leading-snug">
                  {item.hi}
                </p>
                <p className="font-english-serif italic text-[13.5px] text-[#5C4D49] mt-1">
                  {item.en}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
