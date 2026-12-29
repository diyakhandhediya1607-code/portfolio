
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  GraduationCap,
  Award,
  BookOpen,
} from "lucide-react";

const education = [
  {
    period: "2024 — 2027",
    title: "Bachelor of Computer Applications",
    institution: "Harivandana College",
    status: "Currently in 6th Semester",
    description:
      "Pursuing undergraduate studies in computer applications, building an academic foundation in computing and software development.",
  },
  {
    period: "Completed",
    title: "Full Stack Development",
    institution: "Red & White Multimedia Education",
    status: "Course Completed",
    description:
      "Completed professional training in frontend and backend web development, including practical application development.",
  },
];

const certificates = [
  {
    title: "Webpage Designing",
    issuer: "NAIT",
    date: "May 2025",
    image: "/images/certificate-webpage.png",
  },
  {
    title: "ChatGPT for Marketing",
    issuer: "Great Learning Academy",
    date: "September 2024",
    image: "/images/certificate-chatgpt.png",
  },
];

function Education() {
  return (
    <section
      id="education"
      className="bg-[#14243A] text-[#F7F6F2] py-24 md:py-32 scroll-mt-20"
    >
      <div className="site-container">

        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 md:mb-28"
        >
          <div className="flex items-center gap-4 mb-8">
            <span className="w-10 h-px bg-[#A9BED6]" />

            <span className="text-xs md:text-sm uppercase tracking-[4px] text-[#A9BED6]">
              04 / Education & Growth
            </span>
          </div>

          <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.08]">
            Learning is a
            <br />
            <span className="italic text-[#A9BED6]">
              continuous journey.
            </span>
          </h2>
        </motion.div>

        {/* EDUCATION SECTION */}
        <div className="grid lg:grid-cols-[0.75fr_1.25fr] gap-12 lg:gap-24">

          {/* LEFT INTRODUCTION */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <GraduationCap
                size={26}
                strokeWidth={1.5}
                className="text-[#A9BED6]"
              />

              <h3 className="font-serif text-3xl">
                Education
              </h3>
            </div>

            <p className="text-[#C0CAD7] text-base leading-8 max-w-sm">
              Building a strong foundation through academic
              learning and practical technical training.
            </p>

            <div className="mt-10 flex items-center gap-3 text-[#A9BED6]">
              <BookOpen size={17} />
              <span className="text-xs tracking-[2px] uppercase">
                Learning & Development
              </span>
            </div>
          </motion.div>

          {/* EDUCATION TIMELINE */}
          <div className="border-t border-[#A9BED6]/30">

            {education.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                className="grid sm:grid-cols-[145px_1fr] gap-5 md:gap-10 py-10 border-b border-[#A9BED6]/20"
              >
                <span className="text-sm font-medium tracking-wider text-[#A9BED6]">
                  {item.period}
                </span>

                <div>
                  <h4 className="font-serif text-2xl md:text-3xl leading-snug mb-3">
                    {item.title}
                  </h4>

                  <p className="text-[#A9BED6] text-base font-medium mb-4">
                    {item.institution}
                  </p>

                  <span className="inline-block border border-[#A9BED6]/30 text-[#D6E1ED] px-4 py-2 text-xs tracking-wide">
                    {item.status}
                  </span>

                  <p className="text-[#C0CAD7] text-sm md:text-base leading-8 mt-5 max-w-xl">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}

          </div>
        </div>

        {/* CERTIFICATIONS */}
        <div className="mt-28 md:mt-36">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 mb-12"
          >
            <div>
              <div className="flex items-center gap-4 mb-6">
                <Award
                  size={23}
                  strokeWidth={1.5}
                  className="text-[#A9BED6]"
                />

                <span className="text-xs uppercase tracking-[4px] text-[#A9BED6]">
                  Credentials
                </span>
              </div>

              <h3 className="font-serif text-4xl sm:text-5xl md:text-6xl">
                Certifications
                <span className="text-[#A9BED6]">.</span>
              </h3>
            </div>

            <p className="text-[#C0CAD7] text-sm md:text-base leading-7 max-w-sm">
              Recognising milestones in learning and exploring
              new technologies.
            </p>
          </motion.div>

          {/* CERTIFICATE GALLERY */}
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">

            {certificates.map((certificate, index) => (
              <motion.article
                key={certificate.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                className="group"
              >
                <div className="bg-[#1B304A] border border-[#A9BED6]/20 p-5 md:p-7 overflow-hidden">
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs uppercase tracking-[2px] text-[#A9BED6]">
                      Certificate / 0{index + 1}
                    </span>

                    <Award size={17} className="text-[#A9BED6]" />
                  </div>

                  <div className="flex items-center justify-center bg-[#F7F6F2] p-3 md:p-4 min-h-[230px] h-[280px] md:h-[340px]">
                    <img
                      src={certificate.image}
                      alt={`${certificate.title} certificate`}
                      loading="lazy"
                      className="max-w-full max-h-full w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                </div>

                <div className="flex justify-between items-start gap-4 mt-6">
                  <div>
                    <h4 className="font-serif text-xl md:text-2xl">
                      {certificate.title}
                    </h4>

                    <p className="text-[#A9BED6] text-sm mt-2">
                      {certificate.issuer}
                    </p>
                  </div>

                  <span className="text-xs md:text-sm text-[#C0CAD7] whitespace-nowrap pt-2">
                    {certificate.date}
                  </span>
                </div>
              </motion.article>
            ))}

          </div>
        </div>

        {/* CLOSING */}
        <div className="mt-28 pt-8 border-t border-[#A9BED6]/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">

          <p className="font-serif italic text-xl text-[#A9BED6]">
            Learning today. Building tomorrow.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 text-sm font-semibold text-[#F7F6F2] hover:text-[#A9BED6] transition-colors"
          >
            Get in touch
            <ArrowUpRight size={18} />
          </a>

        </div>

      </div>
    </section>
  );
}

export default Education;
