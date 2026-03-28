"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, slideInLeft, slideInRight } from "@/lib/motion";

const certifications = [
  {
    name: "MERN Stack",
    issuer: "Nexskill",
    icon: "⚛️",
  },
  {
    name: "Networking Fundamentals",
    issuer: "HP LIFE",
    icon: "🌐",
  },
  {
    name: "Introduction to Cyber Security",
    issuer: "HP LIFE",
    icon: "🔐",
  },
];

const learningStats = [
  { label: "Google Skills Streak", value: "180+", icon: "📚" },
  { label: "Duolingo Streak", value: "180+", icon: "🦉" },
  { label: "Semester", value: "2nd", icon: "🎓" },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-[var(--bg-secondary)]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-4">
            About <span className="text-[var(--accent)]">Me</span>
          </h2>
          <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
            Get to know the person behind the code
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={slideInLeft}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold text-[var(--text-primary)]">
              Hi, I&apos;m <span className="text-[var(--accent)]">Kashaf Khan</span> 👋
            </h3>

            <div className="space-y-4 text-[var(--text-secondary)] leading-relaxed">
              <p>
                I&apos;m a 2nd-year BS Cyber Security student at BZU Multan who&apos;s
                passionate about building beautiful, functional web experiences.
                My unique background in security informs how I approach frontend
                development—I think about user privacy, data protection, and
                secure coding practices in every project I build.
              </p>
              <p>
                I&apos;ve earned certifications in MERN Stack Development and
                Networking Fundamentals, and I&apos;m currently expanding my
                skills through Google&apos;s learning platform and Duolingo for
                English proficiency.
              </p>
              <p>
                I believe great software should be both <span className="text-[var(--accent)]">secure</span> AND{" "}
                <span className="text-[var(--accent)]">delightful</span> to use.
                That&apos;s what drives me to keep learning and building.
              </p>
            </div>

            {/* Learning Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {learningStats.map((stat) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ scale: 1.05 }}
                  className="bg-[var(--bg-card)] p-4 rounded-lg text-center"
                >
                  <div className="text-2xl mb-1">{stat.icon}</div>
                  <div className="text-xl font-bold text-[var(--accent)]">
                    {stat.value}
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Certifications */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={slideInRight}
            className="space-y-6"
          >
            <h4 className="text-xl font-semibold text-[var(--text-primary)]">
              Certifications & Credentials
            </h4>

            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, x: 10 }}
                  className="bg-[var(--bg-card)] p-5 rounded-lg flex items-center gap-4 cursor-pointer"
                >
                  <div className="text-3xl">{cert.icon}</div>
                  <div>
                    <h5 className="font-semibold text-[var(--text-primary)]">
                      {cert.name}
                    </h5>
                    <p className="text-sm text-[var(--text-muted)]">
                      {cert.issuer}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Current Focus */}
            <div className="bg-[var(--bg-card)] p-5 rounded-lg border-l-4 border-[var(--accent)]">
              <h5 className="font-semibold text-[var(--text-primary)] mb-2">
                Currently Learning
              </h5>
              <div className="flex flex-wrap gap-2">
                {["Three.js", "React Three Fiber", "Advanced React Patterns", "WebGL"].map(
                  (skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-[var(--primary-light)]/30 text-[var(--accent)] text-sm rounded-full"
                    >
                      {skill}
                    </span>
                  )
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}