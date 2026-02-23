"use client";

import { Github, Linkedin, Mail, Heart } from "lucide-react";

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/forum-mathuria",
    icon: Linkedin,
  },
  {
    name: "GitHub",
    href: "https://github.com/forummathuria",
    icon: Github,
  },
  {
    name: "Email",
    href: "mailto:forummathuria@gmail.com",
    icon: Mail,
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="text-center md:text-left">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              &copy; {new Date().getFullYear()} Forum Mathuria. All rights reserved.
            </p>
            <p className="mt-1 flex items-center justify-center gap-1 text-xs text-gray-500 dark:text-gray-500 md:justify-start">
              Built with <Heart size={12} className="text-coral" /> using Next.js & Tailwind CSS
            </p>
          </div>
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-navy dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-teal"
                aria-label={link.name}
              >
                <link.icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
