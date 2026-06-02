import React from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { SCHEDULE } from "@/content";
import { SacredDivider } from "@/components/Ornaments";

const Icon = ({ name, ...props }) => {
  const Cmp = Icons[name] || Icons.Sparkles;
  return <Cmp {...props} />;
};

const Schedule = () => {
  return (
    <section
      id="schedule"
      data-testid="schedule-section"
      className="relative py-20 md:py-28 px-5 md:px-8 bg-[#F9F4EB]/40 border-y border-[#E8D8A6]/60"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <SacredDivider />
          <h2
            data-testid="schedule-heading-hindi"
            className="mt-4 font-hindi text-3xl md:text-5xl text-[#731712] sacred-text-shadow"
          >
            अनुष्ठान कार्यक्रम
          </h2>
          <p
            data-testid="schedule-heading-english"
            className="mt-1 font-english-serif italic text-xl md:text-2xl text-[#9E7B36]"
          >
            Retreat Schedule
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-2 gap-10">
          {SCHEDULE.map((day, dayIdx) => (
            <motion.div
              key={dayIdx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7 }}
              data-testid={`schedule-day-${dayIdx + 1}`}
              className="relative"
            >
              {/* Day header */}
              <div className="mb-8 text-center">
                <span className="inline-block font-english-serif text-[11px] tracking-[0.35em] uppercase px-3 py-1 rounded-full bg-[#FFFDF7] border border-[#E8D8A6] text-[#9E7B36]">
                  {day.day} • {day.dayHi}
                </span>
                <h3 className="mt-3 font-hindi text-2xl md:text-3xl text-[#731712]">
                  {day.dateHi}
                </h3>
                <p className="font-english-serif italic text-lg text-[#5C4D49]">
                  {day.date}
                </p>
              </div>

              {/* Timeline */}
              <div className="relative pl-10">
                {/* vertical line */}
                <div className="absolute left-[14px] top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-[#C5A059] to-transparent" />

                <ul className="space-y-6">
                  {day.events.map((ev, evIdx) => (
                    <motion.li
                      key={evIdx}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: evIdx * 0.07 }}
                      data-testid={`schedule-event-${dayIdx + 1}-${evIdx}`}
                      className="relative group"
                    >
                      {/* Node */}
                      <span className="absolute -left-[26px] top-2 w-3 h-3 rounded-full timeline-node" />

                      <div className="p-5 rounded-2xl bg-[#FFFDF7] border border-[#E8D8A6] hover:border-[#C5A059] transition-all hover:shadow-[0_12px_30px_-20px_rgba(115,23,18,0.3)]">
                        <div className="flex items-start gap-3">
                          <div className="shrink-0 w-9 h-9 rounded-lg bg-[#F9F4EB] border border-[#E8D8A6] flex items-center justify-center text-[#C85507]">
                            <Icon name={ev.icon} size={17} />
                          </div>
                          <div className="flex-1">
                            <p className="font-english-serif text-[13px] tracking-[0.16em] uppercase text-[#8B1E15]">
                              {ev.time}
                            </p>
                            <p className="font-hindi text-[16px] text-[#2D2422] leading-snug mt-1">
                              {ev.hi}
                            </p>
                            <p className="font-english-serif italic text-[14px] text-[#5C4D49] mt-0.5">
                              {ev.en}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Schedule;
