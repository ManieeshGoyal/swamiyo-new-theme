import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Phone, X } from "lucide-react";

const PHONE = "919664003370";
const PHONE_DISPLAY = "+91 96640 03370";
const WA_MESSAGE = encodeURIComponent(
  "Namaste 🙏 I would like to know more about the Aadhik Maas Samapan Anushthan (Vishnu Sahasranam Havan & Sadhana, 13-14 June 2026)."
);

const FloatingContact = () => {
  const [open, setOpen] = useState(false);

  return (
    <div
      data-testid="floating-contact-widget"
      className="fixed bottom-5 right-5 md:bottom-7 md:right-7 z-50 flex flex-col items-end gap-3"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            data-testid="floating-contact-panel"
            className="w-[280px] rounded-2xl bg-[#FFFDF7] border border-[#E8D8A6] shadow-[0_20px_60px_-15px_rgba(115,23,18,0.35)] overflow-hidden"
          >
            <div className="bg-gradient-to-br from-[#8B1E15] to-[#731712] px-4 py-3 text-[#FFFDF7]">
              <p className="font-english-serif text-[15px] font-medium leading-tight">
                Connect with us
              </p>
              <p className="font-hindi text-[12px] text-[#E8D8A6] mt-0.5">
                सहायता हेतु संपर्क करें
              </p>
            </div>

            <a
              href={`https://wa.me/${PHONE}?text=${WA_MESSAGE}`}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="floating-whatsapp-link"
              className="flex items-center gap-3 px-4 py-3 hover:bg-[#F9F4EB] transition-colors border-b border-[#E8D8A6]/60"
            >
              <span className="shrink-0 w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center text-white">
                <WhatsAppGlyph />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block font-english-serif text-[14px] font-medium text-[#2D2422]">
                  Chat on WhatsApp
                </span>
                <span className="block font-body text-[12px] text-[#5C4D49] truncate">
                  {PHONE_DISPLAY}
                </span>
              </span>
            </a>

            <a
              href={`tel:+${PHONE}`}
              data-testid="floating-call-link"
              className="flex items-center gap-3 px-4 py-3 hover:bg-[#F9F4EB] transition-colors"
            >
              <span className="shrink-0 w-10 h-10 rounded-full bg-[#C85507] flex items-center justify-center text-white">
                <Phone size={18} />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block font-english-serif text-[14px] font-medium text-[#2D2422]">
                  Call Now
                </span>
                <span className="block font-hindi text-[12px] text-[#5C4D49]">
                  अभी कॉल करें
                </span>
              </span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setOpen(!open)}
        data-testid="floating-contact-toggle"
        aria-label="Open contact options"
        whileTap={{ scale: 0.92 }}
        className="relative w-14 h-14 md:w-[60px] md:h-[60px] rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.6)] flex items-center justify-center group"
      >
        {!open && (
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
        )}
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="relative"
            >
              <X size={22} />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="relative"
            >
              <WhatsAppGlyph size={26} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
};

const WhatsAppGlyph = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.788 2.722.788.817 0 2.15-.515 2.336-1.318.115-.488.115-.847.115-1.247 0-.142-.072-.244-.244-.358-.187-.144-.488-.215-.717-.358-.215-.143-1.232-.473-1.418-.473zM16.097 5.444c-5.804 0-10.5 4.696-10.5 10.5 0 1.953.546 3.85 1.563 5.504l-1 3.65 3.76-.984c1.59.873 3.388 1.33 5.176 1.33 5.804 0 10.5-4.696 10.5-10.5 0-2.812-1.094-5.456-3.082-7.444a10.43 10.43 0 0 0-7.418-3.056zm0 19.236c-1.604 0-3.18-.43-4.554-1.244l-.33-.2-3.388.886.9-3.302-.215-.343a8.732 8.732 0 0 1-1.337-4.633c0-4.81 3.917-8.726 8.74-8.726 2.32 0 4.5.902 6.143 2.544 1.64 1.643 2.555 3.823 2.555 6.143-.014 4.81-3.93 8.875-8.554 8.875z" />
  </svg>
);

export default FloatingContact;
