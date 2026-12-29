
import { ArrowUpRight, ArrowUp } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#14243A] text-[#F7F6F2] border-t border-white/10">
      <div className="site-container py-12">

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">

          <div>
            <a
              href="#home"
              className="font-serif text-3xl tracking-tight hover:text-[#A9BED6] transition-colors"
            >
              Diya Khandhediya<span className="text-[#A9BED6]">.</span>
            </a>

            <p className="text-[#A9BED6] text-sm mt-4">
              Full Stack Developer · Building for the web.
            </p>
          </div>

          <div className="flex flex-wrap gap-7 text-sm text-[#D0D8E2]">
            <a
              href="https://github.com/diyakhandhediya1607-code/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              {/* <Github size={17} /> */}
              GitHub
              <ArrowUpRight size={14} />
            </a>

            <a
              href="https://www.linkedin.com/in/diya-khandhediya-18192131a/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              {/* <Linkedin size={17} /> */}
              LinkedIn
              <ArrowUpRight size={14} />
            </a>

            <a
              href="mailto:diyakhandhediya1607@gmail.com"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              Email
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-xs text-[#A9BED6]">
            © {new Date().getFullYear()} Diya Khandhediya. All rights reserved.
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#A9BED6] hover:text-white transition-colors"
          >
            Back to top
            <ArrowUp size={15} />
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
