"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Github, Linkedin, Mail } from "lucide-react";

const roles = [
  "Data Analyst",
  "BI Developer",
  "ETL Engineer",
  "SQL Expert",
];

function FloatingParticles() {
  const [particles, setParticles] = useState<
    { id: number; x: number; y: number; size: number; duration: number; delay: number }[]
  >([]);

  useEffect(() => {
    const generated = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5,
    }));
    setParticles(generated);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-teal/20 dark:bg-teal/10"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 15, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const handleTyping = useCallback(() => {
    const currentRole = roles[roleIndex];

    if (!isDeleting) {
      if (displayText.length < currentRole.length) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
      } else {
        setTimeout(() => setIsDeleting(true), 2000);
        return;
      }
    } else {
      if (displayText.length > 0) {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
        return;
      }
    }
  }, [displayText, isDeleting, roleIndex]);

  useEffect(() => {
    const speed = isDeleting ? 50 : 100;
    const timer = setTimeout(handleTyping, speed);
    return () => clearTimeout(timer);
  }, [handleTyping, isDeleting]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 dark:from-gray-950 dark:via-slate-900 dark:to-gray-900"
    >
      <FloatingParticles />

      {/* Gradient orbs */}
      <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-teal/10 blur-3xl" />
      <div className="absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-coral/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-32 text-center sm:px-6 lg:px-8">
        {/* Profile image placeholder */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-8 h-32 w-32 overflow-hidden rounded-full border-4 border-white bg-gradient-to-br from-navy to-teal shadow-xl dark:border-gray-700"
        >
          <div className="flex h-full w-full items-center justify-center text-3xl font-bold text-white">
            FM
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-4 text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl md:text-6xl"
        >
          Forum <span className="gradient-text">Mathuria</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-6 h-10"
        >
          <span className="text-xl font-medium text-teal sm:text-2xl md:text-3xl">
            {displayText}
          </span>
          <span className="animate-pulse text-xl font-light text-teal sm:text-2xl md:text-3xl">
            |
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mx-auto mb-10 max-w-2xl text-lg text-gray-600 dark:text-gray-400"
        >
          Turning data into actionable insights through SQL, Python, and
          visualization. Passionate about building efficient data pipelines and
          creating impactful dashboards.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mb-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="rounded-xl bg-navy px-8 py-3 font-medium text-white shadow-lg transition-all hover:bg-navy/90 hover:shadow-xl dark:bg-teal dark:hover:bg-teal/90"
          >
            View Projects
          </a>
          <a
            href="/resume/Forum_Mathuria_Resume.pdf"
            download
            className="rounded-xl border-2 border-navy px-8 py-3 font-medium text-navy transition-all hover:bg-navy hover:text-white dark:border-teal dark:text-teal dark:hover:bg-teal dark:hover:text-white"
          >
            Download Resume
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="flex items-center justify-center gap-4"
        >
          <a
            href="https://www.linkedin.com/in/forum-mathuria"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg p-3 text-gray-500 transition-colors hover:bg-white hover:text-navy hover:shadow-md dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-teal"
            aria-label="LinkedIn"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="https://github.com/forummathuria"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg p-3 text-gray-500 transition-colors hover:bg-white hover:text-navy hover:shadow-md dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-teal"
            aria-label="GitHub"
          >
            <Github size={24} />
          </a>
          <a
            href="mailto:forummathuria@gmail.com"
            className="rounded-lg p-3 text-gray-500 transition-colors hover:bg-white hover:text-navy hover:shadow-md dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-teal"
            aria-label="Email"
          >
            <Mail size={24} />
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="text-gray-400" size={28} />
        </motion.div>
      </motion.div>
    </section>
  );
}
