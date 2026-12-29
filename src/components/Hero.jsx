
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  MapPin,
<<<<<<< HEAD
  Sparkles
=======
  Sparkles,
>>>>>>> 593f701c261fc9f60a1478a5840bb274a2bf1a97
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { personalInfo } from "../data/portfolioData";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-[#14243A] text-[#F7F6F2] pt-32 pb-24 lg:pt-36 overflow-hidden flex items-center scroll-mt-20"
    >
      {/* BACKGROUND DETAILS */}
      <div className="absolute top-[-150px] right-[-100px] w-[500px] h-[500px] rounded-full bg-[#7893B5]/10 blur-[130px] pointer-events-none" />

      <div className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full bg-[#7893B5]/5 blur-[120px] pointer-events-none" />

      <div className="site-container relative z-10 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-16 lg:gap-20 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-[650px]"
        >
          {/* AVAILABILITY */}
          <div className="inline-flex items-center gap-3 border border-[#A9BED6]/25 rounded-full px-5 py-3 mb-10">
            <span className="w-2 h-2 rounded-full bg-[#A8C5B1]" />

            <span className="text-xs tracking-[1.5px] text-[#D0D8E2] uppercase">
              Open to Opportunities
            </span>
          </div>

          {/* INTRODUCTION */}
          <p className="text-[#A9BED6] text-sm tracking-[5px] uppercase mb-5">
            Hello, I'm
          </p>

          <h1 className="font-serif text-[clamp(52px,6.5vw,88px)] leading-[1.12] tracking-tight">
            Diya
            <br />
            <span className="italic text-[#A9BED6]">
              Khandhediya.
            </span>
          </h1>

          {/* ROLE */}
          <div className="flex items-center gap-4 mt-9">
            <span className="w-12 h-px bg-[#7893B5]" />

            <h2 className="text-lg md:text-xl tracking-wide font-medium">
              Full Stack Developer
            </h2>
          </div>

          {/* DESCRIPTION */}
          <p className="text-[#C0CAD7] text-base md:text-lg leading-[1.9] mt-7 max-w-[540px]">
            I build thoughtful digital experiences by combining
            frontend creativity, backend engineering and
            AI-assisted development.
          </p>

          {/* ACTION BUTTONS */}
          <div className="flex flex-wrap gap-5 mt-10">

            <a
              href="#projects"
              className="hero-primary"
            >
              Explore My Work
              <ArrowUpRight size={18} />
            </a>

            <a
              href="#contact"
              className="hero-secondary"
            >
              Let's Connect
              <ArrowUpRight size={18} />
            </a>

          </div>

          {/* SOCIAL LINKS */}
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4 mt-14 pt-7 border-t border-[#A9BED6]/20">

            <span className="flex items-center gap-2 text-sm text-[#B9C7D6]">
              <MapPin size={16} />
              Rajkot, Gujarat
            </span>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm text-[#B9C7D6] hover:text-white transition-colors"
            >
<<<<<<< HEAD
<FaGithub size={20} />
=======
              <FaGithub size={20} />

>>>>>>> 593f701c261fc9f60a1478a5840bb274a2bf1a97
              GitHub
              <ArrowUpRight size={13} />
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm text-[#B9C7D6] hover:text-white transition-colors"
            >
<<<<<<< HEAD
<FaLinkedin size={20} />              LinkedIn
=======
              <FaLinkedin size={20} />
              LinkedIn
>>>>>>> 593f701c261fc9f60a1478a5840bb274a2bf1a97
              <ArrowUpRight size={13} />
            </a>

          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="relative w-full max-w-[460px] mx-auto lg:ml-auto lg:mr-5 mt-8 lg:mt-0"
        >

          {/* DECORATIVE FRAME */}
          <div className="absolute inset-0 translate-x-5 -translate-y-5 border border-[#7893B5]/50" />

          {/* IMAGE */}
          <div className="relative z-10 overflow-hidden border border-[#A9BED6]/30 bg-[#1B304A] p-2">
            <img
              src={personalInfo.profileImage}
              alt="Diya Khandhediya"
              className="block w-full h-[420px] sm:h-[500px] lg:h-[540px] object-cover object-top"
            />
          </div>

          {/* FLOATING LABEL */}
          <div className="absolute z-20 -bottom-7 -left-5 sm:-left-9 bg-[#1B304A] border border-[#A9BED6]/30 text-[#F7F6F2] px-6 py-5 shadow-xl">

            <div className="flex items-center gap-3 mb-3">
              <Sparkles size={16} className="text-[#A9BED6]" />

              <span className="text-[10px] uppercase tracking-[2px] text-[#A9BED6] font-semibold">
                My Approach
              </span>
            </div>

            <p className="font-serif text-xl">
              Build. Learn. Evolve.
            </p>

          </div>

          {/* IMAGE CAPTION */}
          <p className="absolute -bottom-16 right-0 text-[#7893B5] text-[10px] tracking-[4px] uppercase">
            Developer Portfolio
          </p>

        </motion.div>

      </div>

      {/* SCROLL INDICATOR */}
      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-3 text-[#A9BED6]/70 hover:text-white transition-colors"
      >
        <span className="text-[10px] tracking-[3px] uppercase">
          Scroll to explore
        </span>

        <ArrowDown size={17} />
      </a>

    </section>
  );
}

export default Hero;
