"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";

const projects = [
  {
    id: 1,
    title: "TaskFlow",
    subtitle: "Task Management Application",
    description:
      "A drag-and-drop task management app designed for students to organize their academic and personal tasks efficiently.",
    problem:
      "Students struggle with task organization and often use multiple apps to manage different aspects of their life. They need a unified, intuitive solution.",
    solution:
      "Built a feature-rich task manager with drag-drop functionality, categorization, priority levels, and due date tracking. The clean UI encourages consistent use.",
    tech: ["React", "Node.js", "MongoDB", "Framer Motion", "Tailwind CSS"],
    demo: "#",
    code: "https://github.com/kashafkhan25/taskflow",
    featured: true,
  },
  {
    id: 2,
    title: "WeatherNow",
    subtitle: "Beautiful Weather Dashboard",
    description:
      "A visually stunning weather application with dynamic backgrounds and real-time weather data.",
    problem:
      "Traditional weather apps are functional but boring. Users want information presented in an engaging, beautiful way.",
    solution:
      "Created an immersive weather experience with animated weather conditions, hourly forecasts, and location-based alerts. Used Framer Motion for smooth transitions.",
    tech: ["React", "OpenWeather API", "Framer Motion", "Tailwind CSS"],
    demo: "#",
    code: "https://github.com/kashafkhan25/weathernow",
    featured: true,
  },
  {
    id: 3,
    title: "Portfolio",
    subtitle: "This Portfolio",
    description:
      "A modern, interactive portfolio showcasing skills and projects with 3D elements and smooth animations.",
    problem:
      "Need a professional online presence that stands out to potential employers and clients.",
    solution:
      "Built a dark-themed portfolio with React Three Fiber 3D elements, Framer Motion animations, and responsive design. Focus on creating a memorable first impression.",
    tech: ["Next.js 14", "React Three Fiber", "Framer Motion", "Tailwind CSS"],
    demo: "#",
    code: "https://github.com/kashafkhan25/portfolio",
    featured: true,
  },
  {
    id: 4,
    title: "SecureVault",
    subtitle: "Security Quiz Game",
    description:
      "An interactive cybersecurity awareness game with 3D elements to make learning security concepts engaging.",
    problem:
      "Cyber security education is often dry and text-heavy. Students need engaging ways to learn important security concepts.",
    solution:
      "Developed a quiz-based game with animated 3D shield and lock icons, progress tracking, and educational explanations for each answer.",
    tech: ["React", "Three.js", "Gamification", "Tailwind CSS"],
    demo: "#",
    code: "https://github.com/kashafkhan25/securevault",
    featured: false,
  },
];

function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className="bg-[var(--bg-card)] rounded-xl overflow-hidden"
    >
      {/* Project Header */}
      <div
        className="p-6 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold text-[var(--text-primary)]">
              {project.title}
            </h3>
            <p className="text-sm text-[var(--accent)]">{project.subtitle}</p>
          </div>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="text-[var(--text-muted)]"
          >
            ▼
          </motion.div>
        </div>

        <p className="text-[var(--text-secondary)]">{project.description}</p>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-2 mt-4">
          {project.tech.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 bg-[var(--primary-light)]/30 text-[var(--accent)] text-xs rounded"
            >
              {tech}
            </span>
          ))}
          {project.tech.length > 3 && (
            <span className="px-2 py-1 text-[var(--text-muted)] text-xs">
              +{project.tech.length - 3} more
            </span>
          )}
        </div>
      </div>

      {/* Expanded Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-[var(--bg-primary)]"
          >
            <div className="p-6 space-y-4">
              <div>
                <h4 className="text-sm font-semibold text-[var(--accent)] mb-2">
                  🔍 Problem
                </h4>
                <p className="text-[var(--text-secondary)] text-sm">
                  {project.problem}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-[var(--accent)] mb-2">
                  ✨ Solution
                </h4>
                <p className="text-[var(--text-secondary)] text-sm">
                  {project.solution}
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                <a
                  href={project.demo}
                  className="px-4 py-2 bg-[var(--accent)] text-[var(--bg-primary)] text-sm font-medium rounded-lg hover:bg-[var(--accent-dark)] transition-colors"
                >
                  View Demo
                </a>
                <a
                  href={project.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 border border-[var(--text-muted)] text-[var(--text-secondary)] text-sm font-medium rounded-lg hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  View Code
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-[var(--bg-secondary)]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-4">
            Featured <span className="text-[var(--accent)]">Projects</span>
          </h2>
          <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
            A selection of projects that showcase my skills and problem-solving
            approach
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6"
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}