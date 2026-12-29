
import { motion } from "framer-motion";
import { ArrowUpRight, Code2, GraduationCap } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

function About() {
  return (
    <section
      id="about"
      className="bg-[#1B304A] text-[#F7F6F2] py-24 md:py-32 scroll-mt-20"
    >
      <div className="site-container">

        {/* SECTION INTRO */}
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-24 items-start">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="w-10 h-px bg-[#A9BED6]" />

              <p className="text-xs md:text-sm uppercase tracking-[4px] text-[#A9BED6]">
                01 / About Me
              </p>
            </div>

            <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.08]">
              Beyond
              <br />
              the
              <br />
              <span className="italic text-[#A9BED6]">
                code.
              </span>
            </h2>

            <p className="text-[#A9BED6] text-sm mt-8 tracking-widest uppercase">
              The person behind the projects.
            </p>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="pt-2 lg:pt-16"
          >
            <p className="text-lg md:text-xl leading-[1.9] text-[#D0D8E2]">
              {personalInfo.about}
            </p>

            {/* PERSONAL HIGHLIGHTS */}
            <div className="grid grid-cols-2 gap-8 mt-14 py-9 border-y border-[#A9BED6]/25">

              <div>
                <div className="flex items-center gap-3 mb-5">
                  <Code2 size={19} className="text-[#A9BED6]" />

                  <span className="text-xs uppercase tracking-[2px] text-[#A9BED6]">
                    Work
                  </span>
                </div>

                <h3 className="font-serif text-5xl md:text-6xl">
                  02
                </h3>

                <p className="text-sm text-[#C0CAD7] mt-3">
                  Featured Projects
                </p>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-5">
                  <GraduationCap size={20} className="text-[#A9BED6]" />

                  <span className="text-xs uppercase tracking-[2px] text-[#A9BED6]">
                    Education
                  </span>
                </div>

                <h3 className="font-serif text-5xl md:text-6xl">
                  2027
                </h3>

                <p className="text-sm text-[#C0CAD7] mt-3">
                  Expected Graduation
                </p>
              </div>

            </div>

            {/* CTA */}
            <a
              href="#contact"
              className="group inline-flex items-center gap-4 mt-10 text-[#F7F6F2] font-medium border-b border-[#A9BED6]/50 pb-3 hover:text-[#A9BED6] transition-colors"
            >
              Let's connect

              <ArrowUpRight
                size={19}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </a>

          </motion.div>
        </div>

        {/* BOTTOM DECORATIVE LINE */}
        <div className="mt-24 md:mt-32 border-t border-[#A9BED6]/20 pt-6 flex justify-between items-center">
          <span className="text-xs tracking-[3px] uppercase text-[#7893B5]">
            Curiosity · Creativity · Development
          </span>

          <span className="text-xs text-[#7893B5]">
            01 — 06
          </span>
        </div>

      </div>
    </section>
  );
}

export default About;
