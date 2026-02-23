"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, FolderKanban, Wrench, Database } from "lucide-react";

const stats = [
  {
    icon: Briefcase,
    value: 3,
    suffix: "+",
    label: "Years Experience",
    detail: "Across data analytics and business analysis roles",
  },
  {
    icon: FolderKanban,
    value: 2,
    suffix: "+",
    label: "Major Projects",
    detail: "End-to-end data pipeline and analytics solutions",
  },
  {
    icon: Wrench,
    value: 10,
    suffix: "+",
    label: "Tools Mastered",
    detail: "SQL, Python, Power BI, dbt, and more",
  },
  {
    icon: Database,
    value: 100,
    suffix: "K+",
    label: "Records Processed",
    detail: "Daily ETL pipeline throughput",
  },
];

function AnimatedCounter({
  value,
  suffix,
  inView,
}: {
  value: number;
  suffix: string;
  inView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span className="text-3xl font-bold text-navy dark:text-teal sm:text-4xl">
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      className="section-padding bg-white dark:bg-gray-950"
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
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="mx-auto h-1 w-20 rounded-full bg-teal" />
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">
              Data-Driven Problem Solver
            </h3>
            <div className="space-y-4 text-gray-600 dark:text-gray-400">
              <p>
                I&apos;m a Business Analytics professional with a passion for
                transforming raw data into meaningful insights. With experience
                spanning data analysis, ETL development, and business
                intelligence, I help organizations make smarter decisions through
                data.
              </p>
              <p>
                My journey began at Hexaware Technologies in India, where I honed
                my skills as a Business Analyst, designing data warehouses and
                building ETL pipelines that processed 100K+ records daily. I then
                pursued a Post Graduate Diploma in Business Analytics at
                Conestoga College, Canada, deepening my expertise in modern data
                tools and cloud technologies.
              </p>
              <p>
                I specialize in SQL, Python, Power BI, and data pipeline
                development. I believe that the best insights come from clean,
                well-structured data and thoughtful visualization.
              </p>
            </div>
          </motion.div>

          {/* Stats */}
          <div ref={ref} className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="group relative rounded-2xl border border-gray-100 bg-gray-50 p-6 text-center transition-all hover:border-teal/30 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900 dark:hover:border-teal/30"
              >
                <div className="mb-3 flex justify-center">
                  <stat.icon className="h-8 w-8 text-teal" />
                </div>
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  inView={inView}
                />
                <p className="mt-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                  {stat.label}
                </p>
                {/* Hover tooltip */}
                <div className="absolute inset-x-2 -bottom-2 translate-y-full opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="rounded-lg bg-navy p-2 text-xs text-white shadow-lg dark:bg-gray-700">
                    {stat.detail}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
