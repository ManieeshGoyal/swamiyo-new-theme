import React from "react";
import { Sparkles, Calendar, MapPin, ArrowRight } from "lucide-react";

const dikshaEvents = [
  {
    id: 1,
    date: "14 June 2026",
    day: "Sunday",
    location: "Valsad Ashram",
    locationNote: "",
    badge: "OFFLINE ONLY",
    featured: false,
  },
  {
    id: 2,
    date: "26th July, 2026",
    day: "Sunday",
    location: "Ahmedabad",
    locationNote: "",
    badge: "OFFLINE ONLY",
    occasion: "Guru Poornima",
    occasionDesc: "Most Auspicious Day for Diksha",
    featured: false,
  },
  {
    id: 3,
    date: "29th July, 2026",
    day: "Wednesday",
    location: "Haridwar Ashram",
    locationNote: "",
    badge: "OFFLINE ONLY",
    occasion: "Guru Poornima",
    occasionDesc: "Most Auspicious Day for Diksha",
    featured: false,
  },
];

const SWAMI_IMG =
  "https://customer-assets.emergentagent.com/job_swami-platform/artifacts/cnp6wr7i_vlcsnap-2025-08-22-15h34m27s220.png";

export default function OfflineDikshaSection() {
  return (
    <section
      data-testid="offline-diksha-section"
      className="py-20 md:py-28 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #FFF8F0 0%, #FFF5EB 50%, #FFE8D6 100%)",
      }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg
          className="w-full h-full"
          viewBox="0 0 800 800"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="diksha-pattern"
              x="0"
              y="0"
              width="200"
              height="200"
              patternUnits="userSpaceOnUse"
            >
              <circle
                cx="100"
                cy="100"
                r="80"
                fill="none"
                stroke="#FF8C00"
                strokeWidth="0.5"
              />
              <circle
                cx="100"
                cy="100"
                r="50"
                fill="none"
                stroke="#D4AF37"
                strokeWidth="0.3"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#diksha-pattern)" />
        </svg>
      </div>

      {/* Ambient glows */}
      <div
        className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "rgba(255,140,0,0.10)", filter: "blur(120px)" }}
      />
      <div
        className="absolute bottom-0 right-0 w-[300px] h-[300px] rounded-full pointer-events-none"
        style={{ background: "rgba(212,175,55,0.10)", filter: "blur(100px)" }}
      />

      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div className="text-center mb-14">
          <span
            className="inline-flex items-center gap-2 text-white text-sm font-semibold px-5 py-2 rounded-full mb-6"
            style={{
              background: "linear-gradient(to right, #8B0000, #A52A2A)",
            }}
          >
            <Sparkles className="w-4 h-4" />
            Upcoming Sacred Events
          </span>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
            style={{ color: "#2D1810" }}
          >
            Offline{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{
                backgroundImage: "linear-gradient(to right, #FF8C00, #D4AF37)",
              }}
            >
              Mantra Diksha
            </span>
          </h2>
          <p
            className="text-lg md:text-xl max-w-2xl mx-auto"
            style={{ color: "#5D4037" }}
          >
            Sacred initiation in physical presence with Swami Yo
          </p>
        </div>

        {/* Grid: image + event cards */}
        <div className="grid lg:grid-cols-3 gap-8 items-center mb-12">
          {/* Swami image */}
          <div className="lg:col-span-1">
            <div className="relative">
              <div
                className="absolute inset-0 rounded-3xl blur-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,140,0,0.2), rgba(255,215,0,0.2))",
                }}
              />
              <div
                className="relative rounded-3xl overflow-hidden shadow-xl border"
                style={{
                  borderColor: "#F5E6D3",
                  boxShadow: "0 20px 40px rgba(139,69,19,0.15)",
                }}
              >
                <img
                  src={SWAMI_IMG}
                  alt="Swami Yogeshwarananda Giri"
                  className="w-full object-cover object-top"
                  style={{ height: "350px" }}
                />
                <div
                  className="absolute bottom-0 inset-x-0 p-6"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(45,24,16,0.8), transparent)",
                  }}
                >
                  <p className="text-white font-semibold text-center">
                    Swami Yogeshwarananda Giri
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Event cards */}
          <div className="lg:col-span-2 grid md:grid-cols-3 gap-6">
            {dikshaEvents.map((event) =>
              event.featured ? (
                // Featured card — dark maroon
                <div
                  key={event.id}
                  className="relative rounded-3xl p-8 shadow-xl overflow-hidden border-2 text-white"
                  style={{
                    background:
                      "linear-gradient(135deg, #8B0000, #A52A2A, #6B0000)",
                    borderColor: "#FFD700",
                  }}
                >
                  {/* Occasion banner */}
                  <div
                    className="absolute top-0 left-0 right-0 py-2 px-4"
                    style={{
                      background: "linear-gradient(to right, #FFD700, #FFA500)",
                    }}
                  >
                    <p
                      className="text-center text-sm font-black"
                      style={{ color: "#8B0000" }}
                    >
                      ✨ {event.occasion} — {event.occasionDesc} ✨
                    </p>
                  </div>

                  {/* OFFLINE badge */}
                  <div className="absolute top-12 right-4">
                    <span
                      className="text-xs font-bold px-4 py-1.5 rounded-full"
                      style={{ backgroundColor: "#FFD700", color: "#8B0000" }}
                    >
                      {event.badge}
                    </span>
                  </div>

                  <div className="pt-10">
                    {/* Date row */}
                    <div className="flex items-start gap-4 mb-6">
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg shrink-0"
                        style={{
                          backgroundColor: "#FFD700",
                          boxShadow: "0 8px 20px rgba(255,215,0,0.3)",
                        }}
                      >
                        <Calendar
                          className="w-7 h-7"
                          style={{ color: "#8B0000" }}
                        />
                      </div>
                      <div>
                        <p className="text-2xl md:text-3xl font-bold text-white">
                          {event.date}
                        </p>
                        <p
                          className="font-semibold"
                          style={{ color: "#FFD700" }}
                        >
                          {event.day}
                        </p>
                      </div>
                    </div>

                    {/* Location row */}
                    <div className="flex items-start gap-4">
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center border shrink-0"
                        style={{
                          backgroundColor: "rgba(255,255,255,0.1)",
                          borderColor: "rgba(255,255,255,0.3)",
                        }}
                      >
                        <MapPin
                          className="w-7 h-7"
                          style={{ color: "#FFD700" }}
                        />
                      </div>
                      <div>
                        <p className="text-xl font-bold text-white">
                          {event.location}
                        </p>
                        <p style={{ color: "rgba(255,255,255,0.8)" }}>
                          {event.locationNote}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Decorative circle */}
                  <div
                    className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full"
                    style={{ backgroundColor: "rgba(255,215,0,0.1)" }}
                  />
                </div>
              ) : (
                // Regular card — white
                <div
                  key={event.id}
                  className="relative rounded-3xl p-8 shadow-xl overflow-hidden bg-white border-2"
                  style={{
                    borderColor: "#F5E6D3",
                    boxShadow: "0 20px 40px rgba(139,69,19,0.10)",
                  }}
                >
                  {/* OFFLINE badge */}
                  <div className="absolute top-4 right-4">
                    <span
                      className="text-xs font-bold px-4 py-1.5 rounded-full text-white"
                      style={{
                        background:
                          "linear-gradient(to right, #8B0000, #A52A2A)",
                      }}
                    >
                      {event.badge}
                    </span>
                  </div>

                  <div className="pt-6">
                    {/* Date row */}
                    <div className="flex items-start gap-4 mb-6">
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg shrink-0"
                        style={{
                          background:
                            "linear-gradient(135deg, #FF8C00, #FFA500)",
                          boxShadow: "0 8px 20px rgba(255,140,0,0.3)",
                        }}
                      >
                        <Calendar className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <p
                          className="text-2xl md:text-3xl font-bold"
                          style={{ color: "#2D1810" }}
                        >
                          {event.date}
                        </p>
                        <p
                          className="font-semibold"
                          style={{ color: "#FF8C00" }}
                        >
                          {event.day}
                        </p>
                      </div>
                    </div>

                    {/* Location row */}
                    <div className="flex items-start gap-4">
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center border shrink-0"
                        style={{
                          background:
                            "linear-gradient(135deg, #FFF5EB, #FFE4CC)",
                          borderColor: "#F5E6D3",
                        }}
                      >
                        <MapPin
                          className="w-7 h-7"
                          style={{ color: "#FF8C00" }}
                        />
                      </div>
                      <div>
                        <p
                          className="text-xl font-bold"
                          style={{ color: "#2D1810" }}
                        >
                          {event.location}
                        </p>
                        <p style={{ color: "#5D4037" }}>{event.locationNote}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>

        {/* CTA */}
        <a href="https://docs.google.com/forms/d/e/1FAIpQLSdOfShT9emg47Prl2UiYmcTv1OHTsVwLV3EdLLWuD6EUFGrnQ/viewform">
          <div className="text-center">
            <button
              data-testid="offline-diksha-cta"
              className="inline-flex items-center justify-center gap-2 rounded-full px-12 py-4 text-lg font-semibold text-white transition-all duration-300 hover:-translate-y-1"
              style={{
                background: "linear-gradient(to right, #FF8C00, #FFA500)",
                boxShadow: "0 8px 25px rgba(255,140,0,0.25)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background =
                  "linear-gradient(to right, #E67E00, #FF8C00)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background =
                  "linear-gradient(to right, #FF8C00, #FFA500)")
              }
            >
              <Sparkles className="w-5 h-5" />
              Apply for Mantra Diksha
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </a>
      </div>
    </section>
  );
}
