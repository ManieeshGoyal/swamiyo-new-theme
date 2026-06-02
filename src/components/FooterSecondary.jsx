import React from "react";
import { IMAGES } from "@/content";
import { Menu, X , Phone  } from "lucide-react";
import { OmSymbol, SacredDivider } from "@/components/Ornaments";
import { Link } from "react-router-dom";

const PHONE = "919664003370";
const PHONE_DISPLAY = "+91 96640 03370";
const WA_MESSAGE = encodeURIComponent(
  "Namaste 🙏 I would like to know more about the Aadhik Maas Samapan Anushthan (Vishnu Sahasranam Havan & Sadhana, 13-14 June 2026)."
);

const FooterSecondary = () => (
    <footer
        data-testid="footer"
        className="bg-[#2D2422]  border-t border-[#d4a73d]/15 px-6 py-12 text-sm"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <img src={IMAGES.logo} alt="Swami Yo" className="h-12 mb-4" /> 
            <p className="mt-3 font-english-serif italic text-[16px] md:text-[17px] text-[#F9F4EB]/80 leading-relaxed">
              Anand Chakra — Inner Awakening Through Shiv-Shakti & Bhairav
              Sadhana. A guided experiential session with Swami Yo.
            </p>``
          </div>

          <div>
            <p className="eyebrow mb-4">Organised by</p>
            <p className="text-[#F5ECD0] mb-1 font-semibold">
              Elite Enterprises
            </p>
            <p className="text-[#B5AE97] text-xs leading-relaxed mb-1">
              Saptrangi Co-op HSG, near Dutt Nagar,
              <br />
              Civil Road, Valsad, Gujarat – 396001
            </p>
            <p className="text-[#7a7263] text-xs mt-2">
              GSTIN: 24AALFE2677G1ZC
            </p>
          </div>

          <div>
            <p className="eyebrow mb-4 color:">Contact</p>
            <a
              href="tel:+919664003370"
              data-testid="footer-phone"
              className="flex items-center gap-2 text-[#B5AE97] hover:text-[#F0C149] transition mb-2 font-semibold"
            >
              <Phone className="w-4 h-4" /> +91 9664 003 370
            </a>
            <a
              href={`https://wa.me/${PHONE}?text=${WA_MESSAGE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[#B5AE97] hover:text-[#F0C149] transition text-xs mb-2"
            >
                <svg
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
  
      fill="currentColor"
      aria-hidden="true"
      className="w-6 h-6"
 
    >
      <path d="M16.004 2.667C8.64 2.667 2.67 8.637 2.67 16c0 2.646.776 5.106 2.108 7.181L2.667 29.333l6.29-2.062A13.27 13.27 0 0 0 16.004 29.333c7.365 0 13.334-5.97 13.334-13.333S23.369 2.667 16.004 2.667Zm0 24.32a10.97 10.97 0 0 1-5.59-1.529l-.4-.238-3.735 1.225 1.245-3.64-.261-.418a11.005 11.005 0 0 1-1.69-5.837c0-6.099 4.953-11.053 11.054-11.053 2.953 0 5.728 1.151 7.815 3.24A10.986 10.986 0 0 1 27.059 16c-.009 6.098-4.962 10.987-11.055 10.987Zm6.063-8.275c-.333-.167-1.965-.969-2.269-1.08-.304-.11-.526-.167-.748.167-.222.333-.859 1.08-1.053 1.303-.194.222-.388.25-.721.083-.333-.167-1.404-.517-2.675-1.65-.988-.881-1.657-1.97-1.851-2.303-.194-.333-.02-.513.146-.678.149-.149.333-.388.5-.583.167-.194.222-.333.333-.555.111-.222.056-.416-.028-.583-.083-.167-.748-1.806-1.026-2.473-.269-.647-.544-.559-.748-.57-.194-.009-.416-.011-.638-.011-.222 0-.583.083-.888.416-.305.333-1.163 1.136-1.163 2.775 0 1.64 1.19 3.223 1.357 3.445.167.222 2.344 3.583 5.681 5.021.793.342 1.413.547 1.895.701.796.253 1.521.218 2.094.132.639-.095 1.965-.803 2.243-1.579.278-.776.278-1.442.194-1.579-.083-.139-.305-.222-.638-.389Z" />
    </svg> WhatsApp Support
            </a>
            <p className="text-[#B5AE97]">
              Address: Swami Vivekananda Sanskar Kendra, Thakur Ghar,
              Mahadevnagar, Mograwadi, Valsad-396001.
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-[#d4a73d]/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] tracking-[0.2em] uppercase text-[#57504a] font-semibold">
          <p>© 2026 Swamiyo Foundation</p>
          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            <Link
              to="/privacy-policy"
              data-testid="footer-privacy-link"
              className="hover:text-[#F0C149] transition"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms-conditions"
              data-testid="footer-terms-link"
              className="hover:text-[#F0C149] transition"
            >
              Terms & Conditions
            </Link>
            <Link
              to="/refund-policy"
              data-testid="footer-refund-link"
              className="hover:text-[#F0C149] transition"
            >
              Refund Policy
            </Link>
          </nav>
        </div>
      </footer>
);

export default FooterSecondary;
