import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  Clock,
  MessageCircle,
  Home,
  ArrowRight,
  Mail,
  Phone,
  Sparkles,
} from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const SWAMI_LOGO =
  "https://customer-assets.emergentagent.com/job_9ab53833-4649-4f8a-b885-2ebb429f52fb/artifacts/k7ho9fsh_%E0%A4%B8%E0%A5%8D%E0%A4%B5%E0%A4%BE%E0%A4%AE%E0%A5%80%20%E0%A4%AF%E0%A5%8B%20%283%29.png";

const WA_NUMBER = "919664003370";
const WA_LINK =
  `https://wa.me/${WA_NUMBER}?text=` +
  encodeURIComponent(
    "Namaste, I just booked my seat for Anand Chakra (31 May 2026, Vadodara).",
  );

export default function Thankyou() {
  const [paymentUrls, setPaymentUrls] = useState({
    diamond: "https://payments.cashfree.com/forms/AnandChakra5",
    gold: "https://payments.cashfree.com/forms/AnandChakra2",
    platinum: "https://payments.cashfree.com/forms?code=AnandChakra3",
  });

  useEffect(() => {
    if (typeof window !== "undefined" && window.fbq) {
      window.fbq("track", "Purchase", {
        content_name: "Anand Chakra Booking",
        currency: "INR",
      });
    }
    window.scrollTo(0, 0);

    (async () => {
      try {
        const { data } = await axios.get(`${API}/config`);
        if (data) {
          setPaymentUrls((p) => ({
            Diamond: data.payment_url_Diamond || p.Diamond,
            gold: data.payment_url_gold || p.gold,
          }));
        }
      } catch (_) {}
    })();
  }, []);

  const goBook = (tier) => {
    const url = paymentUrls[tier];

    const pricing = {
      gold: 200,
      platinum: 350,
      diamond: 500,
    };

    if (typeof window !== "undefined" && window.fbq) {
      window.fbq("track", "InitiateCheckout", {
        content_name: `Anand Chakra ${tier}`,
        value: pricing[tier] || 0,
        currency: "INR",
      });
    }

    if (url) {
      window.location.href = url;
    }
  };

  return (
    <div
      className="min-h-screen text-[#1C1810] relative overflow-hidden"
      style={{ backgroundColor: "#FFFDF7" }}
    >
      {/* Subtle warm background texture */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 60% 0%, rgba(212,167,61,0.08) 0%, transparent 60%)",
          }}
        />
      </div>

      {/* Header */}
      <header
        className="border-b border-[#d4a73d]/25"
        style={{
          backgroundColor: "rgba(255,253,247,0.92)",
          backdropFilter: "blur(8px)",
        }}
      >
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            to="/"
            data-testid="thankyou-home-link"
            className="inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase font-semibold transition"
            style={{ color: "#7A6A4A" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#B07D10")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#7A6A4A")}
          >
            <Home className="w-4 h-4" /> Home
          </Link>
          <img src={SWAMI_LOGO} alt="Swami Yo" className="h-9 w-auto" />
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-14 md:py-20">
        {/* Hero section */}
        <div className="text-center">
          <div
            data-testid="thankyou-success-icon"
            className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8"
            style={{
              border: "2px solid #C9940A",
              backgroundColor: "rgba(201,148,10,0.08)",
            }}
          >
            <CheckCircle2
              className="w-12 h-12"
              strokeWidth={1.8}
              style={{ color: "#C9940A" }}
            />
          </div>

          <p
            className="mb-4 text-xs tracking-[0.28em] uppercase font-bold"
            style={{ color: "#C9940A" }}
          >
            Booking Confirmed
          </p>
          <h1
            data-testid="thankyou-heading"
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.02] mb-6"
            style={{ color: "#1C1810" }}
          >
            Thank you.
            <br />
            <span className="italic" style={{ color: "#B07D10" }}>
              Your seat is reserved.
            </span>
          </h1>
          <p
            className="text-lg sm:text-xl font-medium max-w-xl mx-auto leading-relaxed mb-2"
            style={{ color: "#3D3525" }}
          >
            We've received your booking for{" "}
            <span className="font-semibold" style={{ color: "#1C1810" }}>
              Anand Chakra
            </span>
            .
          </p>
          <p
            className="text-base max-w-xl mx-auto leading-relaxed"
            style={{ color: "#6B5E42" }}
          >
            Our team will reach out to you within{" "}
            <span className="font-semibold" style={{ color: "#C9940A" }}>
              24–48 hours
            </span>{" "}
            with your ticket number, venue details and entry instructions.
          </p>
        </div>

        {/* Divider */}
        <div
          className="my-12 h-px"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(201,148,10,0.3), transparent)",
          }}
        />

        {/* Next steps */}
        <section
          data-testid="thankyou-next-steps"
          className="p-7 sm:p-9 mb-12"
          style={{
            backgroundColor: "#FBF7EE",
            border: "1px solid rgba(201,148,10,0.2)",
          }}
        >
          <p
            className="mb-5 text-xs tracking-[0.28em] uppercase font-bold"
            style={{ color: "#C9940A" }}
          >
            What happens next
          </p>
          <ul className="space-y-5">
            {[
              {
                icon: <Clock className="w-5 h-5" />,
                t: "Within 24–48 hours",
                d: "Our team will contact you on WhatsApp with your ticket number and confirmation.",
              },
              {
                icon: <MessageCircle className="w-5 h-5" />,
                t: "Pre-event information",
                d: "You'll receive a reminder with full venue directions, entry timing, and what to bring.",
              },
              {
                icon: <Sparkles className="w-5 h-5" />,
                t: "On event day — 31 May 2026",
                d: "Arrive at CC Mehta Auditorium by 6:30 PM. Guided sadhana starts sharp at 7:00 PM.",
              },
            ].map((s, i) => (
              <li key={i} className="flex items-start gap-4">
                <div
                  className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
                  style={{
                    backgroundColor: "rgba(201,148,10,0.1)",
                    border: "1px solid rgba(201,148,10,0.25)",
                    color: "#C9940A",
                  }}
                >
                  {s.icon}
                </div>
                <div>
                  <div
                    className="font-serif text-lg font-bold mb-1"
                    style={{ color: "#1C1810" }}
                  >
                    {s.t}
                  </div>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "#6B5E42" }}
                  >
                    {s.d}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Book another seat */}
        <section data-testid="thankyou-book-another" className="mb-12">
          <div className="text-center mb-7">
            <p
              className="mb-3 text-xs tracking-[0.28em] uppercase font-bold"
              style={{ color: "#C9940A" }}
            >
              Bringing a friend or family?
            </p>
            <h2
              className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight"
              style={{ color: "#1C1810" }}
            >
              Book another seat.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {/* Diamond — Sold Out */}
            <button
              type="button"
              onClick={() => goBook("diamond")}
              data-testid="thankyou-book-diamond-btn"
              className="relative overflow-hidden group p-6 sm:p-7 text-left transition-all"
              style={{
                border: "1px solid rgba(0,0,0,0.1)",
                backgroundColor: "#F5F2EA",
                opacity: 0.7,
                cursor: "not-allowed",
              }}
              disabled
            >
              <p
                className="text-xs tracking-[0.22em] uppercase font-bold mb-3"
                style={{ color: "#9E9080" }}
              >
                Diamond | SOLD OUT
              </p>
              <div
                className="font-serif text-4xl sm:text-5xl font-black mb-2"
                style={{ color: "#2E2920" }}
              >
                ₹500
              </div>
              <p
                className="text-sm mb-5 leading-relaxed"
                style={{ color: "#9E9080" }}
              >
                Front Premium Seating · Better visibility of Swami Ji during
                live guidance
              </p>
              <span
                className="inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase font-bold"
                style={{ color: "#C0392B" }}
              >
                SOLD OUT <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>

            {/* Gold — Recommended */}
            <button
              type="button"
              onClick={() => goBook("gold")}
              data-testid="thankyou-book-gold-btn"
              className="relative overflow-hidden group p-6 sm:p-7 text-left transition-all"
              style={{
                border: "2px solid #C9940A",
                backgroundColor: "#FFF8E6",
                boxShadow: "0 4px 20px rgba(201,148,10,0.15)",
              }}
            >
              <div
                className="absolute top-3 right-3 text-[9px] tracking-[0.2em] uppercase font-bold px-2 py-0.5"
                style={{ backgroundColor: "#C9940A", color: "#FFFDF7" }}
              >
                Recommended
              </div>
              <p
                className="text-xs tracking-[0.28em] uppercase font-bold mb-3"
                style={{ color: "#C9940A" }}
              >
                GOLD
              </p>
              <div
                className="font-serif text-4xl sm:text-5xl font-black mb-2"
                style={{ color: "#C9940A" }}
              >
                ₹200
              </div>
              <p
                className="text-sm mb-5 leading-relaxed"
                style={{ color: "#5C4F30" }}
              >
                Comfortable seating arrangement · Access to all sessions &
                activities
              </p>
              <span
                className="inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase font-bold group-hover:gap-3 transition-all"
                style={{ color: "#C9940A" }}
              >
                Book GOLD{" "}
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
              </span>
            </button>

            {/* Platinum — Sold Out */}
            <button
              type="button"
              onClick={() => goBook("platinum")}
              disabled
              data-testid="thankyou-book-platinum-btn"
              className="relative overflow-hidden group p-6 sm:p-7 text-left transition-all"
              style={{
                border: "1px solid rgba(0,0,0,0.1)",
                backgroundColor: "#F5F2EA",
                opacity: 0.7,
                cursor: "not-allowed",
              }}
            >
              <p
                className="text-xs tracking-[0.22em] uppercase font-bold mb-3"
                style={{ color: "#9E9080" }}
              >
                Platinum
              </p>
              <div
                className="font-serif text-4xl sm:text-5xl font-black mb-2"
                style={{ color: "#2E2920" }}
              >
                ₹350
              </div>
              <p
                className="text-sm mb-5 leading-relaxed"
                style={{ color: "#9E9080" }}
              >
                Comfortable seating arrangement · Access to all sessions &
                activities
              </p>
              <span
                className="inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase font-bold"
                style={{ color: "#C0392B" }}
              >
                SOLD OUT <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>
        </section>

        {/* Support */}
        <section
          data-testid="thankyou-support"
          className="pt-10"
          style={{ borderTop: "1px solid rgba(201,148,10,0.2)" }}
        >
          <div className="text-center mb-6">
            <p
              className="mb-3 text-xs tracking-[0.28em] uppercase font-bold"
              style={{ color: "#C9940A" }}
            >
              Questions?
            </p>
            <h3
              className="font-serif text-xl sm:text-2xl font-bold"
              style={{ color: "#1C1810" }}
            >
              Reach out anytime.
            </h3>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center items-center">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="thankyou-whatsapp-cta"
              className="inline-flex items-center gap-2 font-bold uppercase tracking-[0.15em] py-3 px-6 text-xs transition"
              style={{ backgroundColor: "#25D366", color: "#fff" }}
            >
              Chat on WhatsApp
            </a>
            <a
              href="tel:+919664003370"
              className="inline-flex items-center gap-2 text-sm font-semibold transition"
              style={{ color: "#1C1810" }}
            >
              <Phone className="w-4 h-4" style={{ color: "#C9940A" }} /> +91
              9664 003 370
            </a>
            <a
              href="mailto:swamiyomantra@gmail.com"
              className="inline-flex items-center gap-2 text-sm transition"
              style={{ color: "#1C1810" }}
            >
              <Mail className="w-4 h-4" style={{ color: "#C9940A" }} />{" "}
              swamiyomantra@gmail.com
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className="px-6 py-8"
        style={{
          borderTop: "1px solid rgba(201,148,10,0.15)",
          backgroundColor: "#FBF8F0",
        }}
      >
        <div
          className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] tracking-[0.22em] uppercase font-semibold"
          style={{ color: "#9E9080" }}
        >
          <p>© 2026 Elite Enterprise · Elitek Digitals</p>
          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            <Link to="/privacy-policy" className="transition hover:opacity-70">
              Privacy Policy
            </Link>
            <Link
              to="/terms-conditions"
              className="transition hover:opacity-70"
            >
              Terms & Conditions
            </Link>
            <Link to="/refund-policy" className="transition hover:opacity-70">
              Refund Policy
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
