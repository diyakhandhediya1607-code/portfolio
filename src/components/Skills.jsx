
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  Code2,
  Layers3,
  Server,
  Database,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    id: "01",
    title: "Frontend Development",
    subtitle: "The visual experience",
    icon: Code2,
    skills: ["HTML5", "CSS3", "JavaScript", "React.js"],
  },
  {
    id: "02",
    title: "Styling & Interface",
    subtitle: "Design meets functionality",
    icon: Layers3,
    skills: ["Tailwind CSS", "Bootstrap", "Responsive Design"],
  },
  {
    id: "03",
    title: "Backend Development",
    subtitle: "Behind the experience",
    icon: Server,
    skills: ["Node.js", "Express.js", "REST APIs", "JWT"],
  },
  {
    id: "04",
    title: "Database",
    subtitle: "Managing application data",
    icon: Database,
    skills: ["MongoDB", "Mongoose"],
  },
  {
    id: "05",
    title: "Tools & Ecosystem",
    subtitle: "Development workflow",
    icon: Wrench,
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "Axios",
      "Redux Toolkit",
      "React Router",
    ],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="relative bg-[#14243A] text-[#F7F6F2] py-24 md:py-32 overflow-hidden scroll-mt-20"
    >
      {/* BACKGROUND DETAIL */}
      <div className="absolute top-20 right-[-180px] w-[400px] h-[400px] rounded-full bg-[#7893B5]/10 blur-[130px] pointer-events-none" />

      <div className="site-container relative z-10">

        {/* INTRODUCTION */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-end mb-20 md:mb-24"
        >
          <div>
            <div className="flex items-center gap-4 mb-8">
              <span className="w-10 h-px bg-[#A9BED6]" />

              <span className="text-xs md:text-sm tracking-[4px] uppercase text-[#A9BED6]">
                02 / What I work with
              </span>
            </div>

            <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.1]">
              My technical
              <br />
              <span className="italic text-[#A9BED6]">
                foundation.
              </span>
            </h2>
          </div>

          <div className="lg:pb-3">
            <p className="text-[#C0CAD7] text-base md:text-lg leading-[1.9] max-w-lg">
              From crafting intuitive interfaces to developing
              functional backend systems, I bring together
              different technologies to build complete
              digital experiences.
            </p>

            <div className="flex items-center gap-3 mt-8">
              <span className="text-xs uppercase tracking-[2px] text-[#A9BED6] font-semibold">
                Technologies & Tools
              </span>

              <ArrowUpRight size={17} className="text-[#A9BED6]" />
            </div>
          </div>
        </motion.div>

        {/* SKILL GROUPS */}
        <div className="border-t border-[#A9BED6]/30">

          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                }}
                className="grid grid-cols-1 md:grid-cols-[65px_0.9fr_1.1fr] gap-5 md:gap-10 py-9 md:py-12 border-b border-[#A9BED6]/20"
              >

                {/* NUMBER */}
                <span className="text-sm tracking-widest text-[#7893B5]">
                  {group.id}
                </span>

                {/* CATEGORY */}
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <Icon
                      size={19}
                      strokeWidth={1.5}
                      className="text-[#A9BED6]"
                    />

                    <h3 className="font-serif text-xl md:text-2xl">
                      {group.title}
                    </h3>
                  </div>

                  <p className="text-sm text-[#91A5BB] tracking-wide">
                    {group.subtitle}
                  </p>
                </div>

                {/* TECHNOLOGIES */}
                <div className="flex flex-wrap gap-3 md:pt-1">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center border border-[#A9BED6]/25 px-4 py-2.5 text-sm text-[#D5DFE9] transition-all duration-300 hover:border-[#A9BED6] hover:bg-[#A9BED6]/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </motion.article>
            );
          })}

        </div>

        {/* AI DEVELOPMENT PANEL */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mt-24 md:mt-32 bg-[#1B304A] border border-[#A9BED6]/20 p-8 md:p-12 lg:p-16 overflow-hidden"
        >

          {/* DECORATIVE ELEMENTS */}
          <div className="absolute -right-20 -top-24 w-80 h-80 rounded-full border border-[#A9BED6]/10 pointer-events-none" />

          <div className="absolute -right-10 -top-14 w-60 h-60 rounded-full border border-[#A9BED6]/10 pointer-events-none" />

          <div className="relative z-10 grid lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-20 items-center">

            {/* AI CONTENT */}
            <div>
              <div className="flex items-center gap-3 mb-7">
                <Sparkles size={19} className="text-[#A9BED6]" />

                <span className="text-xs tracking-[3px] uppercase text-[#A9BED6]">
                  Beyond traditional development
                </span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-[1.2]">
                Development,
                <br />
                <span className="italic text-[#A9BED6]">
                  enhanced by AI.
                </span>
              </h3>

              <p className="text-[#C0CAD7] leading-8 max-w-xl mt-7 text-sm md:text-base">
                Incorporating AI-assisted workflows to explore
                solutions, support coding, troubleshoot issues
                and improve development efficiency while
                maintaining hands-on involvement.
              </p>
            </div>

            {/* AI TOOLS */}
            <div className="lg:border-l lg:border-[#A9BED6]/20 lg:pl-12">
              <p className="text-xs uppercase tracking-[3px] text-[#A9BED6] mb-7">
                Tools in my workflow
              </p>

              <div className="space-y-5">
                {["ChatGPT", "Gemini", "Antigravity"].map(
                  (tool, index) => (
                    <div
                      key={tool}
                      className="flex items-center justify-between border-b border-[#A9BED6]/20 pb-4"
                    >
                      <span className="text-lg md:text-xl font-serif text-[#F7F6F2]">
                        {tool}
                      </span>

                      <span className="text-xs text-[#7893B5]">
                        0{index + 1}
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>

          </div>
        </motion.div>

        {/* CLOSING */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mt-14">

          <p className="font-serif italic text-lg text-[#A9BED6]">
            Curiosity drives the craft.
          </p>

          <a
            href="#projects"
            className="group inline-flex items-center gap-3 text-sm font-semibold text-[#F7F6F2] border-b border-[#A9BED6]/40 pb-3 hover:text-[#A9BED6] transition-colors"
          >
            See what I build

            <ArrowUpRight
              size={17}
              className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            />
          </a>

        </div>

      </div>
    </section>
  );
}

export default Skills;
