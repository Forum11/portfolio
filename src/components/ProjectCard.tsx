"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Github,
  ChevronRight,
  X,
  BarChart3,
  CheckCircle2,
} from "lucide-react";
import { projects, projectCategories, type Project } from "@/data/projects";

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl dark:bg-gray-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-white/80 p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800/80 dark:text-gray-400 dark:hover:bg-gray-700"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        {/* Project Image/Header */}
        <div className="relative h-48 overflow-hidden rounded-t-2xl bg-gradient-to-br from-navy to-teal sm:h-56">
          <div className="flex h-full items-center justify-center">
            <BarChart3 size={64} className="text-white/30" />
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-6">
            <h3 className="text-2xl font-bold text-white">{project.title}</h3>
            <span className="mt-1 inline-block rounded-full bg-white/20 px-3 py-1 text-sm text-white">
              {project.category}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          {/* Tech Stack */}
          <div className="mb-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-teal/10 px-3 py-1 text-sm font-medium text-teal"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Description */}
          <div className="mb-6">
            <h4 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
              Overview
            </h4>
            <p className="text-gray-600 dark:text-gray-400">
              {project.fullDescription}
            </p>
          </div>

          {/* Key Findings */}
          <div className="mb-6">
            <h4 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
              Key Findings
            </h4>
            <ul className="space-y-2">
              {project.keyFindings.map((finding, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-gray-600 dark:text-gray-400"
                >
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 flex-shrink-0 text-green-500"
                  />
                  {finding}
                </li>
              ))}
            </ul>
          </div>

          {/* Power BI Embed */}
          {project.powerBiEmbed && (
            <div className="mb-6">
              <h4 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
                Interactive Dashboard
              </h4>
              <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700">
                <iframe
                  title={`${project.title} Dashboard`}
                  width="100%"
                  height="400"
                  src={project.powerBiEmbed}
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
            </div>
          )}

          {!project.powerBiEmbed && (
            <div className="mb-6 rounded-xl border-2 border-dashed border-gray-200 p-6 text-center dark:border-gray-700">
              <BarChart3 size={32} className="mx-auto mb-2 text-gray-400" />
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Interactive dashboard coming soon
              </p>
            </div>
          )}

          {/* Links */}
          <div className="flex flex-wrap gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600"
              >
                <Github size={16} /> View on GitHub
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl bg-teal px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal/90"
              >
                <ExternalLink size={16} /> Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectSection() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = projects.filter(
    (p) => activeCategory === "All" || p.category === activeCategory
  );

  return (
    <section
      id="projects"
      className="section-padding bg-gray-50 dark:bg-gray-900"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="mx-auto h-1 w-20 rounded-full bg-teal" />
          <p className="mx-auto mt-4 max-w-xl text-gray-600 dark:text-gray-400">
            End-to-end data solutions showcasing analytics, engineering, and
            visualization expertise
          </p>
        </motion.div>

        {/* Filter */}
        <div className="mb-8 flex justify-center gap-2">
          {projectCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                activeCategory === category
                  ? "bg-navy text-white shadow-md dark:bg-teal"
                  : "bg-white text-gray-600 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Project Cards */}
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all hover:shadow-xl dark:border-gray-800 dark:bg-gray-800"
                onClick={() => setSelectedProject(project)}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-navy/80 to-teal/80">
                  <div className="flex h-full items-center justify-center">
                    <BarChart3
                      size={48}
                      className="text-white/30 transition-transform group-hover:scale-110"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  <span className="absolute right-3 top-3 rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
                    {project.shortDescription}
                  </p>

                  {/* Tech tags */}
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-gray-100 px-2 py-0.5 text-xs text-gray-600 dark:bg-gray-700 dark:text-gray-400"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="rounded-md bg-gray-100 px-2 py-0.5 text-xs text-gray-600 dark:bg-gray-700 dark:text-gray-400">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  {/* View Details */}
                  <div className="flex items-center gap-1 text-sm font-medium text-teal transition-colors group-hover:text-navy dark:group-hover:text-teal">
                    View Details <ChevronRight size={16} />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
