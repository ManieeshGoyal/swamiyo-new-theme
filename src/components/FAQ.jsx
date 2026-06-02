import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { FAQS } from "@/content";
import { SacredDivider, OmSymbol } from "@/components/Ornaments";

const FAQ = () => (
  <section
    id="faq"
    data-testid="faq-section"
    className="relative py-20 md:py-28 px-5 md:px-8"
  >
    <div className="max-w-3xl mx-auto">
      <div className="text-center">
        <SacredDivider />
        <h2
          data-testid="faq-heading-hindi"
          className="mt-4 font-hindi text-3xl md:text-5xl text-[#731712] sacred-text-shadow"
        >
          सामान्य प्रश्न
        </h2>
        <p
          data-testid="faq-heading-english"
          className="mt-1 font-english-serif italic text-xl md:text-2xl text-[#9E7B36]"
        >
          Frequently Asked Questions
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-10"
      >
        <Accordion type="single" collapsible className="space-y-3">
          {FAQS.map((faq, idx) => (
            <AccordionItem
              key={idx}
              value={`item-${idx}`}
              data-testid={`faq-accordion-item-${idx}`}
              className="bg-[#FFFDF7] border border-[#E8D8A6] rounded-2xl px-5 hover:border-[#C5A059] transition-colors"
            >
              <AccordionTrigger
                data-testid={`faq-trigger-${idx}`}
                className="text-left hover:no-underline py-5"
              >
                <span className="flex items-start gap-3">
                  <OmSymbol size={18} className="text-[#C85507] mt-0.5 shrink-0" />
                  <span>
                    <span className="block font-hindi text-[16px] text-[#2D2422] leading-snug">
                      {faq.qHi}
                    </span>
                    <span className="block font-english-serif italic text-[14.5px] text-[#5C4D49] mt-0.5">
                      {faq.qEn}
                    </span>
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent
                data-testid={`faq-content-${idx}`}
                className="pb-5 pl-8"
              >
                <p className="font-hindi text-[15px] text-[#2D2422] leading-loose">
                  {faq.aHi}
                </p>
                <p className="font-english-serif italic text-[14.5px] text-[#5C4D49] mt-2 leading-relaxed">
                  {faq.aEn}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </div>
  </section>
);

export default FAQ;
