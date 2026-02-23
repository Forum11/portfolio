"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, Mail, Linkedin, Github, CheckCircle, AlertCircle } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section
      id="contact"
      className="section-padding bg-white dark:bg-gray-950"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <div className="mx-auto h-1 w-20 rounded-full bg-teal" />
          <p className="mx-auto mt-4 max-w-xl text-gray-600 dark:text-gray-400">
            Have a project in mind or want to discuss data analytics? I&apos;d love to
            hear from you.
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700 outline-none transition-colors focus:border-teal focus:ring-2 focus:ring-teal/20 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700 outline-none transition-colors focus:border-teal focus:ring-2 focus:ring-teal/20 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700 outline-none transition-colors focus:border-teal focus:ring-2 focus:ring-teal/20 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
                  placeholder="Tell me about your project or idea..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3.5 font-medium text-white transition-colors hover:bg-navy/90 disabled:opacity-60 dark:bg-teal dark:hover:bg-teal/90"
              >
                {status === "sending" ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={18} /> Send Message
                  </>
                )}
              </motion.button>

              {/* Status messages */}
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 rounded-xl bg-green-50 p-4 text-green-700 dark:bg-green-900/20 dark:text-green-400"
                >
                  <CheckCircle size={20} />
                  Message sent successfully! I&apos;ll get back to you soon.
                </motion.div>
              )}

              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 rounded-xl bg-red-50 p-4 text-red-700 dark:bg-red-900/20 dark:text-red-400"
                >
                  <AlertCircle size={20} />
                  Something went wrong. Please try again or email me directly.
                </motion.div>
              )}
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col justify-center"
          >
            <h3 className="mb-6 text-xl font-semibold text-gray-900 dark:text-white">
              Or reach me directly
            </h3>
            <div className="space-y-4">
              <a
                href="mailto:forummathuria@gmail.com"
                className="flex items-center gap-4 rounded-xl border border-gray-100 bg-gray-50 p-4 transition-all hover:border-teal/30 hover:shadow-md dark:border-gray-800 dark:bg-gray-900"
              >
                <div className="rounded-lg bg-teal/10 p-3 text-teal">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Email
                  </p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    forummathuria@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/forum-mathuria"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl border border-gray-100 bg-gray-50 p-4 transition-all hover:border-teal/30 hover:shadow-md dark:border-gray-800 dark:bg-gray-900"
              >
                <div className="rounded-lg bg-blue-500/10 p-3 text-blue-500">
                  <Linkedin size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    LinkedIn
                  </p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    forum-mathuria
                  </p>
                </div>
              </a>

              <a
                href="https://github.com/forummathuria"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl border border-gray-100 bg-gray-50 p-4 transition-all hover:border-teal/30 hover:shadow-md dark:border-gray-800 dark:bg-gray-900"
              >
                <div className="rounded-lg bg-gray-900/10 p-3 text-gray-900 dark:bg-white/10 dark:text-white">
                  <Github size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    GitHub
                  </p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    forummathuria
                  </p>
                </div>
              </a>
            </div>

            <div className="mt-8 rounded-xl bg-gradient-to-br from-navy to-teal p-6 text-white">
              <h4 className="mb-2 text-lg font-semibold">Open to Opportunities</h4>
              <p className="text-sm text-white/80">
                I&apos;m currently open to data analyst and business analyst positions.
                Feel free to reach out for collaborations or just a friendly chat
                about data!
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
