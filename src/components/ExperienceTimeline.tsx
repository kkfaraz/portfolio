"use client";

import { motion } from "framer-motion";
import { experienceEntries } from "@/data/portfolio";
import { HeadingAccent, SectionHeading } from "./SectionHeading";
import { EASE_OUT } from "./motion/Reveal";

export function ExperienceTimeline() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative scroll-mt-20 border-t border-line py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div id="experience-heading">
          <SectionHeading
            index="05"
            label="Experience & Research"
            title={
              <>
                Work that shipped,
                <br />
                <HeadingAccent>research that holds up.</HeadingAccent>
              </>
            }
            description="A chronological record of engineering roles and applied research — verified against CV records, repositories and academic documentation."
          />
        </div>

        <div className="mt-12 lg:mt-16">
          {experienceEntries.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{ duration: 0.8, ease: EASE_OUT }}
              className="group grid gap-5 border-t border-line py-10 last:border-b sm:gap-8 lg:grid-cols-12 lg:py-14"
            >
              {/* Period rail */}
              <div className="lg:col-span-3">
                <div className="lg:sticky lg:top-24">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(experienceEntries.length).padStart(2, "0")}
                  </span>
                  <p className="mt-2.5 font-mono text-sm text-paper">
                    {item.period}
                  </p>
                  <p className="mt-1.5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-faint">
                    {item.employmentType}
                    <br />
                    {item.location}
                  </p>
                </div>
              </div>

              {/* Role details */}
              <div className="lg:col-span-9">
                <h3 className="text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-paper">
                  {item.role}
                </h3>
                <p className="mt-1.5 font-serif text-2xl italic leading-none text-accent">
                  {item.organization}
                </p>
                <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-muted">
                  {item.summary}
                </p>

                <ul className="mt-6 max-w-3xl space-y-3">
                  {item.contributions.map((contribution) => (
                    <li
                      key={contribution}
                      className="flex items-start gap-3.5 text-[15px] leading-relaxed text-paper/85"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.65em] h-1 w-1 shrink-0 rounded-full bg-accent"
                      />
                      <span>{contribution}</span>
                    </li>
                  ))}
                </ul>

                <ul
                  aria-label={`${item.organization} technology stack`}
                  className="mt-6 flex flex-wrap gap-1.5"
                >
                  {item.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-line bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] text-muted transition-colors group-hover:border-line-strong"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
