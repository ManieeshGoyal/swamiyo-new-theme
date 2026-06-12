import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { OmSymbol } from "@/components/Ornaments";
import { CASHFREE_URL, IMAGES } from "@/content";

const NAV = [
  { id: "about", en: "About" },
  { id: "includes", en: "Includes" },
  { id: "schedule", en: "Schedule" },
  { id: "swami", en: "Swami Yo" },
  { id: "venue", en: "Venue" },
  { id: "faq", en: "FAQ" },
  { id: "contact", en: "Contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      data-testid="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#FFFDF7]/95 backdrop-blur-md border-b border-[#E8D8A6]/60 shadow-[0_4px_18px_rgba(139,30,21,0.06)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-3 flex items-center justify-between gap-6">
        {/* Logo */}
        <a
          href="#top"
          data-testid="navbar-logo-link"
          className="flex items-center gap-3 group"
        >
          <div className="relative">
            <div className="absolute inset-0 mandala-bg rounded-full scale-150" />
            <img
              src={IMAGES.logo}
              alt="Swami Yo Logo"
              className="relative h-11 md:h-12 w-auto object-contain"
            />
          </div>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-7">
          {NAV.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                data-testid={`nav-link-${item.id}`}
                className="nav-link font-english-serif text-[15px] tracking-wide text-[#5C4D49] hover:text-[#8B1E15] transition-colors"
              >
                {item.en}
                <span className="ml-1.5 font-hindi text-[12px] text-[#9E7B36]">
                  • {item.hi}
                </span>
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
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

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          data-testid="mobile-menu-toggle"
          aria-label="Toggle menu"
          className="lg:hidden p-2 rounded-md text-[#731712] hover:bg-[#F9F4EB] transition-colors"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden bg-[#FFFDF7] border-t border-[#E8D8A6]/60 px-6 py-4"
          data-testid="mobile-menu-panel"
        >
          <ul className="flex flex-col gap-3">
            {NAV.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  data-testid={`mobile-nav-link-${item.id}`}
                  className="block py-2 font-english-serif text-base text-[#2D2422] hover:text-[#8B1E15]"
                >
                  {item.en}{" "}
                  <span className="font-hindi text-sm text-[#9E7B36]">
                    • {item.hi}
                  </span>
                </a>
              </li>
            ))}
            <li>
              {/* <a
                href={CASHFREE_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="mobile-register-button"
                className="inline-flex items-center gap-2 btn-saffron font-english-serif uppercase tracking-[0.18em] text-sm px-5 py-2.5 rounded-full mt-2"
              >
                <OmSymbol size={16} /> Register / पंजीकरण.
              </a> */}

                <a
            href="#"
            className="hidden md:inline-flex items-center gap-2 bg-gray-700/40 text-black cursor-not-allowed font-english-serif text-sm uppercase tracking-[0.18em] px-5 py-2.5 rounded-full border border-gray-600"
          >
            <OmSymbol size={16} />
            NON-AC Rooms • Sold Out
          </a>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
