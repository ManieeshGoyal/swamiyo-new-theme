import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, Phone } from "lucide-react";

const SWAMI_LOGO =
  "https://customer-assets.emergentagent.com/job_9ab53833-4649-4f8a-b885-2ebb429f52fb/artifacts/k7ho9fsh_%E0%A4%B8%E0%A5%8D%E0%A4%B5%E0%A4%BE%E0%A4%AE%E0%A5%80%20%E0%A4%AF%E0%A5%8B%20%283%29.png";

const WA_LINK =
  "https://wa.me/919664003370?text=" +
  encodeURIComponent(
    "Namaste, I have a question about the Anand Chakra event in Vadodara (31 May 2026).",
  );

const POLICIES = {
  "privacy-policy": {
    title: "Privacy Policy",
    intro:
      "This privacy policy explains how Elite Enterprise collects and uses personal information for the Anand Chakra event.",
    sections: [
      {
        h: "Information We Collect",
        items: ["Name", "Email", "Phone Number"],
      },
      {
        h: "How We Use Your Information",
        items: [
          "Confirm bookings and event registrations",
          "Send event updates, reminders and WhatsApp confirmations",
          "Provide customer support before and during the event",
        ],
      },
      {
        h: "Data Protection",
        body: "We do NOT sell or misuse your data. Users can request data updates or deletion at any time by contacting us on the details below.",
      },
    ],
  },
  "terms-conditions": {
    title: "Terms & Conditions",
    intro: "Organisation: Elite Enterprise",
    sections: [
      {
        h: "1. Nature of Services",
        body: "Services provided are spiritual and experiential in nature and are meant for personal growth, inner awakening and well-being.",
      },
      {
        h: "2. User Information",
        body: "Accurate information must be provided during booking. Incorrect details may result in booking cancellation without refund.",
      },
      {
        h: "3. Payments",
        body: "All payments follow our Refund Policy. Please review the refund policy before making payment.",
      },
      {
        h: "4. Intellectual Property",
        body: "All content — including teachings, video recordings, photographs and event materials — belongs to Swami Yo, Elite Enterprise and their partners.",
      },
      {
        h: "5. Purpose",
        body: "The Anand Chakra session is conducted for spiritual and educational purposes only.",
      },
      {
        h: "6. Technical Issues",
        body: "We are not responsible for user-side technical issues (internet, payment gateway failures on the user end, device errors) that may affect booking or service delivery.",
      },
      {
        h: "7. Governing Law",
        body: "These terms are governed by the laws of Valsad, Gujarat, India.",
      },
    ],
  },
  "refund-policy": {
    title: "Refund Policy",
    intro: "Elite Enterprise · Anand Chakra Event",
    sections: [
      {
        h: "General Policy",
        body: "Payments for spiritual services are generally non-refundable unless stated otherwise.",
      },
      {
        h: "Missed Sessions",
        body: "If you are unable to attend, missed sessions may be reviewed for alternate arrangements where applicable. Please contact us before the event date.",
      },
      {
        h: "Duplicate Transactions",
        body: "Duplicate transactions within 48 hours will be reviewed and the excess amount will be processed for refund accordingly.",
      },
    ],
  },
};

export default function Policy({ slug }) {
  const p = POLICIES[slug];

  if (!p) {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-6"
        style={{ backgroundColor: "#FFFDF7", color: "#1C1810" }}
      >
        <div className="text-center">
          <h1 className="font-serif text-4xl font-bold mb-4">Page not found</h1>
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-bold uppercase tracking-[0.15em] py-3 px-6 text-xs transition"
            style={{ backgroundColor: "#C9940A", color: "#FFFDF7" }}
          >
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "#FFFDF7", color: "#1C1810" }}
    >
      {/* Header */}
      <header
        className="sticky top-0 z-20"
        style={{
          borderBottom: "1px solid rgba(201,148,10,0.2)",
          backgroundColor: "rgba(255,253,247,0.92)",
          backdropFilter: "blur(8px)",
        }}
      >
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            to="/"
            data-testid="back-to-home"
            className="inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase font-semibold transition"
            style={{ color: "#7A6A4A" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#C9940A")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#7A6A4A")}
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <img src={SWAMI_LOGO} alt="Swami Yo" className="h-9 w-auto" />
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-14 md:py-20">
        {/* Eyebrow */}
        <p
          className="mb-4 text-xs tracking-[0.28em] uppercase font-bold"
          style={{ color: "#C9940A" }}
        >
          Legal
        </p>

        {/* Title */}
        <h1
          data-testid={`policy-title-${slug}`}
          className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.02] mb-5"
          style={{ color: "#1C1810" }}
        >
          {p.title}
        </h1>

        {/* Intro */}
        <p
          className="text-base sm:text-lg mb-12 leading-relaxed"
          style={{ color: "#6B5E42" }}
        >
          {p.intro}
        </p>

        {/* Divider */}
        <div
          className="mb-12"
          style={{
            height: "1px",
            background:
              "linear-gradient(to right, rgba(201,148,10,0.4), rgba(201,148,10,0.1), transparent)",
          }}
        />

        {/* Sections */}
        <div className="space-y-10">
          {p.sections.map((s, i) => (
            <section key={i}>
              <h2
                className="font-serif text-xl sm:text-2xl font-bold mb-4"
                style={{ color: "#B07D10" }}
              >
                {s.h}
              </h2>
              {s.body && (
                <p className="leading-relaxed" style={{ color: "#3D3525" }}>
                  {s.body}
                </p>
              )}
              {s.items && (
                <ul className="space-y-2">
                  {s.items.map((it, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-3"
                      style={{ color: "#3D3525" }}
                    >
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: "#C9940A" }}
                      />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Contact block */}
        <div
          className="mt-16 pt-8"
          style={{ borderTop: "1px solid rgba(201,148,10,0.2)" }}
        >
          <p
            className="mb-4 text-xs tracking-[0.28em] uppercase font-bold"
            style={{ color: "#C9940A" }}
          >
            Contact
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-4">
            <a
              href="mailto:swamiyomantra@gmail.com"
              className="inline-flex items-center gap-2 text-sm transition"
              style={{ color: "#1C1810" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#C9940A")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#1C1810")}
            >
              <Mail className="w-4 h-4" style={{ color: "#C9940A" }} />
              swamiyomantra@gmail.com
            </a>
            <a
              href="tel:+919664003370"
              className="inline-flex items-center gap-2 text-sm transition"
              style={{ color: "#1C1810" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#C9940A")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#1C1810")}
            >
              <Phone className="w-4 h-4" style={{ color: "#C9940A" }} />
              +91 9664 003 370
            </a>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold transition"
              style={{ color: "#25D366" }}
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Cross-links */}
        <nav
          className="mt-12 pt-6 flex flex-wrap gap-x-6 gap-y-2 text-[11px] tracking-[0.22em] uppercase font-semibold"
          style={{ borderTop: "1px solid rgba(201,148,10,0.12)" }}
        >
          {Object.keys(POLICIES)
            .filter((s) => s !== slug)
            .map((s) => (
              <Link
                key={s}
                to={`/${s}`}
                className="transition"
                style={{ color: "#9E9080" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#C9940A")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#9E9080")}
              >
                {POLICIES[s].title} →
              </Link>
            ))}
        </nav>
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
          className="max-w-4xl mx-auto text-center text-[11px] tracking-[0.22em] uppercase font-semibold"
          style={{ color: "#9E9080" }}
        >
          © 2026 Elite Enterprise · Elitek Digitals
        </div>
      </footer>
    </div>
  );
}
