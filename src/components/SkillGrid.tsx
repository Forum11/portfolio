"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { skills, skillCategories, type Skill } from "@/data/skills";

const levelColors: Record<Skill["level"], string> = {
  Advanced: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  Intermediate: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  Beginner: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
};

export default function SkillGrid() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const filteredSkills = skills.filter((skill) => {
    const matchesCategory =
      activeCategory === "All" || skill.category === activeCategory;
    const matchesSearch = skill.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id="skills"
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
            Skills & <span className="gradient-text">Tools</span>
          </h2>
          <div className="mx-auto h-1 w-20 rounded-full bg-teal" />
          <p className="mx-auto mt-4 max-w-xl text-gray-600 dark:text-gray-400">
            Technologies and tools I work with to build data solutions
          </p>
        </motion.div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          {/* Search */}
          <div className="relative w-full sm:w-64">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Search skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-700 outline-none transition-colors focus:border-teal focus:ring-2 focus:ring-teal/20 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
            />
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap justify-center gap-2">
            {skillCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  activeCategory === category
                    ? "bg-navy text-white shadow-md dark:bg-teal"
                    : "bg-white text-gray-600 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <motion.div layout className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                onClick={() =>
                  setSelectedSkill(
                    selectedSkill === skill.name ? null : skill.name
                  )
                }
                className={`group cursor-pointer rounded-xl border bg-white p-4 text-center transition-all hover:border-teal/30 hover:shadow-lg dark:bg-gray-800 ${
                  selectedSkill === skill.name
                    ? "border-teal shadow-lg ring-2 ring-teal/20 dark:border-teal"
                    : "border-gray-100 dark:border-gray-700"
                }`}
              >
                <h4 className="mb-2 text-sm font-semibold text-gray-800 dark:text-gray-200">
                  {skill.name}
                </h4>
                <AnimatePresence>
                  {selectedSkill === skill.name && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                    >
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                          levelColors[skill.level]
                        }`}
                      >
                        {skill.level}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-500 opacity-0 transition-opacity group-hover:opacity-100">
                  Click to see level
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredSkills.length === 0 && (
          <p className="mt-8 text-center text-gray-500 dark:text-gray-400">
            No skills match your search. Try a different keyword.
          </p>
        )}
      </div>
    </section>
  );
}
