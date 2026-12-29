
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, ArrowUpRight, Send } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSending) return;

    setStatus({ type: "", message: "" });
    setIsSending(true);

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to send your message."
        );
      }

      setStatus({
        type: "success",
        message: "Thank you! Your message has been sent successfully.",
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        website: "",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error.message ||
          "Something went wrong. Please try again.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#14243A] text-[#F7F6F2] py-24 md:py-10"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-sm uppercase tracking-[0.3em] text-[#A9BED6] mb-6">
              Get in touch
            </p>

            <h2 className="font-serif text-5xl md:text-7xl leading-[1.08] mb-8">
              Let's build
              <br />
              something
              <br />
              <span className="italic text-[#A9BED6]">
                meaningful.
              </span>
            </h2>

            <p className="text-[#D0D8E2] leading-8 max-w-md mb-12">
              Have an opportunity, a project idea, or simply want to connect?
              Diya would love to hear from you.
            </p>

            <div className="space-y-7">
              <a
                href="mailto:diyakhandhediya1607@gmail.com"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center">
                  <Mail size={19} />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-[#A9BED6] mb-1">
                    Email
                  </p>
                  <p className="text-sm md:text-base group-hover:text-[#A9BED6] transition-colors">
                    diyakhandhediya1607@gmail.com
                  </p>
                </div>

                <ArrowUpRight className="ml-auto" size={18} />
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center">
                  <MapPin size={19} />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-[#A9BED6] mb-1">
                    Location
                  </p>
                  <p>Rajkot, Gujarat, India</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="border-t border-white/20 pt-8 lg:border-t-0 lg:pt-0"
          >
            <p className="text-sm uppercase tracking-[0.2em] text-[#A9BED6] mb-8">
              Send a message
            </p>

            <form onSubmit={handleSubmit} className="space-y-7">

              {/* Spam trap: hidden from normal visitors */}
              <div
                aria-hidden="true"
                className="absolute -left-[9999px]"
              >
                <label htmlFor="website">Leave this field empty</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex="-1"
                  autoComplete="off"
                  value={formData.website}
                  onChange={handleChange}
                />
              </div>

              {[
                { name: "name", label: "Your name", type: "text" },
                { name: "email", label: "Your email", type: "email" },
                { name: "subject", label: "Subject", type: "text" },
              ].map((field) => (
                <div key={field.name}>
                  <label
                    htmlFor={field.name}
                    className="block text-sm text-[#D0D8E2] mb-3"
                  >
                    {field.label}
                  </label>

                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    value={formData[field.name]}
                    onChange={handleChange}
                    required
                    maxLength={field.name === "subject" ? 150 : 100}
                    autoComplete={
                      field.name === "name"
                        ? "name"
                        : field.name === "email"
                          ? "email"
                          : "off"
                    }
                    className="w-full bg-transparent border-b border-white/30 py-3 outline-none focus:border-[#A9BED6] transition-colors"
                  />
                </div>
              ))}

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm text-[#D0D8E2] mb-3"
                >
                  Your message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  maxLength={5000}
                  className="w-full bg-transparent border-b border-white/30 py-3 outline-none resize-none focus:border-[#A9BED6] transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="flex items-center gap-3 bg-[#F7F6F2] text-[#14243A] px-7 py-4 rounded-full font-medium hover:bg-[#A9BED6] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSending ? "Sending..." : "Send Message"}
                <Send size={16} />
              </button>

              {status.message && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-sm ${
                    status.type === "success"
                      ? "text-green-300"
                      : "text-red-300"
                  }`}
                >
                  {status.message}
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
