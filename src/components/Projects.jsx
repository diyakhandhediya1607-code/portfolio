
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  Layers,
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "NaxCart",
    category: "FULL STACK E-COMMERCE",
    description:
      "A full-stack e-commerce application designed to provide a complete online shopping experience, combining customer-facing shopping features with administrative product management.",
    image: "/images/naxcart-preview.png",
    imageAlt: "NaxCart e-commerce application",
    live: "https://nax-cart.vercel.app/",
    github:
      "https://github.com/diyakhandhediya1607-code/NaxCart/",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    features: [
      "User Registration & Login",
      "Shopping Cart",
      "Checkout",
      "Admin Dashboard",
      "Product Management",
    ],
    type: "Full Stack Project",
  },
  {
    number: "02",
    name: "Rapid Shop",
    category: "FRONTEND DEVELOPMENT",
    description:
      "A responsive shopping interface focused on simplifying product discovery through intuitive search, product filtering and a convenient cart experience.",
    image: "/images/rapidshop-preview.png",
    imageAlt: "Rapid Shop shopping application",
    live: "https://rapid-shop-1.vercel.app/",
    github:
      "https://github.com/diyakhandhediya1607-code/rapid-shop-1/",
    stack: ["React.js"],
    features: [
      "Product Search",
      "Product Filtering",
      "Shopping Cart",
      "Responsive Interface",
    ],
    type: "Frontend Project",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#14243A] text-white py-26 md:py-8"
    >
      <div className="site-container">

        {/* SECTION INTRO */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid lg:grid-cols-2 gap-10 items-end mb-20"
        >
          <div>
            <div className="flex items-center gap-3 mb-7">
              <span className="w-8 h-px bg-[#A9BED6]" />

              <span className="text-xs uppercase tracking-[4px] text-[#A9BED6]">
                03 / Selected Work
              </span>
            </div>

            <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl leading-[1.1]">
              Things I've
              <br />
              <span className="italic text-[#A9BED6]">
                brought to life.
              </span>
            </h2>
          </div>

          <p className="text-[#C0CAD7] leading-8 max-w-lg lg:pb-2">
            A collection of projects where I explore ideas,
            work with modern technologies and turn concepts
            into functional digital experiences.
          </p>
        </motion.div>

        {/* PROJECTS */}
        <div className="space-y-28">

          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center"
            >

              {/* PROJECT IMAGE */}
              <div
                className={`relative group ${
                  index === 1 ? "lg:order-2" : ""
                }`}
              >
                <div className="absolute inset-0 translate-x-3 translate-y-3 border border-[#7893B5]/40" />

                <div className="relative overflow-hidden bg-[#EAE9E4] p-2">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover object-top transition-transform duration-700 group-hover:scale-[1.025]"
                  />

                  <div className="absolute bottom-5 left-5 bg-[#14243A] text-white px-4 py-2 text-xs tracking-wider">
                    {project.type}
                  </div>
                </div>
              </div>

              {/* PROJECT INFORMATION */}
              <div className={index === 1 ? "lg:order-1" : ""}>

                <div className="flex items-center justify-between mb-7">
                  <span className="text-sm tracking-[3px] text-[#A9BED6]">
                    PROJECT / {project.number}
                  </span>

                  <span className="w-10 h-px bg-[#7893B5]" />
                </div>

                <p className="text-xs tracking-[3px] uppercase text-[#7893B5] mb-4">
                  {project.category}
                </p>

                <h3 className="font-serif text-4xl sm:text-5xl md:text-6xl mb-6">
                  {project.name}
                  <span className="text-[#7893B5]">.</span>
                </h3>

                <p className="text-[#C0CAD7] leading-8 text-sm md:text-base max-w-xl">
                  {project.description}
                </p>

                {/* FEATURES */}
                <div className="mt-8">
                  <p className="text-xs uppercase tracking-[3px] text-[#A9BED6] mb-4">
                    Key Features
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.features.map((feature) => (
                      <span
                        key={feature}
                        className="border border-white/15 px-3 py-2 text-xs text-[#D3DCE6]"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* TECHNOLOGY STACK */}
                <div className="mt-8">
                  <p className="text-xs uppercase tracking-[3px] text-[#A9BED6] mb-4">
                    Technologies
                  </p>

                  <div className="flex flex-wrap gap-x-5 gap-y-3">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="flex items-center gap-2 text-sm text-white"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#A9BED6]" />
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* LINKS */}
                <div className="flex flex-wrap items-center gap-6 mt-10 pt-7 border-t border-white/15">

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 text-[#14243A] px-6 py-3.5 text-sm font-semibold  transition"
                  >
                    Live Preview
                    <ExternalLink size={16} />
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-[#D4DDE8] hover:text-white transition"
                  >
                    <Code2 size={18} />
                    Source Code
                    <ArrowUpRight size={15} />
                  </a>

                </div>

              </div>
            </motion.article>
          ))}

        </div>

        {/* CLOSING */}
        <div className="mt-28 pt-8 border-t border-white/15 flex flex-col sm:flex-row justify-between gap-5 items-start sm:items-center">

          <div className="flex items-center gap-3">
            <Layers size={18} className="text-[#A9BED6]" />
            <p className="text-sm text-[#C0CAD7]">
              Every project is another opportunity to grow.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#A9BED6] transition"
          >
            Have a project in mind?
            <ArrowUpRight size={17} />
          </a>

        </div>

      </div>
    </section>
  );
}

export default Projects;
