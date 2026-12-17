
"use client";

import { useState } from "react";

const projects = [
  {
    number: "01",
    title: "Supply Chain Analytics",
    category: "Data Analytics",
    description:
      "Analyzes supply chain data, tracks business KPIs and evaluates supplier performance to identify operational issues and support better business decisions.",
    technologies: "Python · Pandas · Plotly · SQL Server · Power BI",
    status: "Completed",
  },
  {
    number: "02",
    title: "Daily Todo Application",
    category: "Web Application",
    description:
      "Helps users organize daily tasks, set deadlines, manage categories, track completed activities and receive reminders to stay productive.",
    technologies: "Next.js · React · JavaScript · Local Storage",
    status: "Completed",
  },
  {
    number: "03",
    title: "AI Interview Assistant",
    category: "Artificial Intelligence",
    description:
      "An AI-based interview practice application concept designed to help students prepare for interviews through practice questions and response feedback.",
    technologies: "Python · AI · NLP · LLM",
    status: "In Progress",
  },
  {
    number: "04",
    title: "WhereDidIKeep – AI Personal Memory Assistant",
    category: "Generative AI · Personal Productivity",
    description:
      "An AI personal memory assistant concept that helps users remember where they kept everyday belongings by saving locations and retrieving them through natural language questions.",
    technologies: "Python · LLM · NLP · SQLite",
    status: "In Progress",
  },
];

const skills = [
  ["Python", "Programming"],
  ["SQL", "Database"],
  ["Excel", "Data Analysis"],
  ["Power BI", "Visualization"],
  ["Data Analysis", "Analytics"],
  ["AI Fundamentals", "Artificial Intelligence"],
  ["Machine Learning Basics", "Learning"],
  ["Generative AI Basics", "Learning"],
];

export default function Home() {
  const [lightMode, setLightMode] = useState(false);

  const sectionBg = lightMode ? "bg-white" : "bg-[#080f1e]";
  const alternateBg = lightMode ? "bg-slate-100" : "bg-[#0d1729]";
  const cardBg = lightMode ? "bg-white" : "bg-[#101c30]";
  const textColor = lightMode ? "text-slate-900" : "text-white";
  const paragraphColor = lightMode ? "text-slate-600" : "text-slate-400";
  const mutedColor = lightMode ? "text-slate-500" : "text-slate-500";
  const borderColor = lightMode ? "border-slate-200" : "border-white/10";

  return (
    <main className={`min-h-screen ${sectionBg} ${textColor}`}>
      {/* NAVBAR */}
      <nav
        className={`sticky top-0 z-50 border-b ${borderColor} ${
          lightMode ? "bg-white/95" : "bg-[#080f1e]/95"
        } backdrop-blur`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-12">
          <div></div>

          <div className={`hidden items-center gap-9 text-sm md:flex ${paragraphColor}`}>
            <a href="#home" className="hover:text-blue-400">Home</a>
            <a href="#about" className="hover:text-blue-400">About</a>
            <a href="#skills" className="hover:text-blue-400">Skills</a>
            <a href="#projects" className="hover:text-blue-400">Projects</a>
            <a href="#contact" className="hover:text-blue-400">Contact</a>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setLightMode(!lightMode)}
              className={`rounded-lg border ${borderColor} px-3 py-3 text-sm transition hover:border-blue-400`}
              aria-label="Toggle theme"
            >
              {lightMode ? "🌙" : "☀️"}
            </button>

            <a
              href="#contact"
              className="rounded-lg border border-blue-400 px-4 py-3 text-sm font-semibold text-blue-500 transition hover:bg-blue-500 hover:text-white"
            >
              Let's Connect ↗
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="mx-auto grid min-h-[780px] max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:px-12"
      >
        <div>
          <h1 className="text-6xl font-bold leading-[1.15] tracking-tight md:text-8xl">
            Hi, I'm
            <span className="mt-2 block text-blue-400">Dhivya R</span>
          </h1>

          <h2
            className={`mt-8 text-2xl font-medium md:text-3xl ${
              lightMode ? "text-slate-700" : "text-slate-300"
            }`}
          >
            Aspiring Data Analyst
          </h2>

          <p className={`mt-7 max-w-xl text-lg leading-9 ${paragraphColor}`}>
            Passionate about transforming data into meaningful insights
            and exploring the possibilities of Artificial Intelligence.
            I enjoy learning new technologies and building practical solutions.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">
            <a
              href="/Dhivya_R_Resume.pdf"
              download
              className="rounded-lg bg-blue-600 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-900/40 transition hover:bg-blue-500"
            >
              Download Resume
            </a>

            <a
              href="#projects"
              className={`rounded-lg border ${borderColor} px-8 py-4 font-semibold transition hover:border-blue-400 hover:text-blue-400`}
            >
              Explore Projects →
            </a>
          </div>

          {/* HERO SOCIAL ICONS - ICONS ONLY */}
          <div className="mt-12 flex flex-wrap items-center gap-8">
            <a
              href="mailto:dhivyagrm2005@gmail.com"
              aria-label="Email"
              title="Email"
              className={`text-2xl transition hover:text-blue-400 ${paragraphColor}`}
            >
              ✉
            </a>

            <a
              href="https://github.com/Dhivya323"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className={`text-2xl transition hover:text-blue-400 ${paragraphColor}`}
            >
              ⌘
            </a>

            <a
              href="https://linkedin.com/in/dhivya-r-031689298"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className={`text-2xl font-bold transition hover:text-blue-400 ${paragraphColor}`}
            >
              in
            </a>
          </div>
        </div>

        {/* PROFILE PLACEHOLDER */}
        <div className="flex justify-center">
          <div className="relative flex h-[340px] w-[340px] items-center justify-center rounded-full border border-blue-400/30 bg-gradient-to-br from-blue-500/20 to-indigo-900/30 shadow-[0_0_100px_rgba(37,99,235,0.15)] md:h-[440px] md:w-[440px]">
            <div className="flex h-[260px] w-[260px] items-center justify-center rounded-full border border-blue-400/40 bg-[#101d35] text-9xl font-bold text-blue-400 md:h-[350px] md:w-[350px]">
              D
            </div>

            <div className="absolute bottom-8 right-0 rounded-xl border border-white/10 bg-[#14233e] px-6 py-4 shadow-xl">
              <p className="text-sm text-slate-400">Currently</p>
              <p className="font-semibold text-blue-300">Learning & Building</p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className={`border-y ${borderColor} ${alternateBg} px-6 py-28 lg:px-12`}
      >
        <div className="mx-auto max-w-7xl">
          <p className="font-semibold tracking-[0.2em] text-blue-400">
            GET TO KNOW ME
          </p>

          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            About Me
          </h2>

          <div className="mt-12 grid gap-12 md:grid-cols-2">
            <p className={`text-lg leading-9 ${paragraphColor}`}>
              I am a final-year B.E. Computer Science and Engineering student
              at Vivekanandha College of Technology for Women.
              I have a strong interest in Data Analytics, programming
              and emerging AI technologies. I believe in continuous learning,
              understanding concepts clearly and improving through practical work.
            </p>

            <div className="grid grid-cols-2 gap-5">
              <div className={`rounded-xl border ${borderColor} ${cardBg} p-7`}>
                <p className="text-4xl font-bold text-blue-400">8.42</p>
                <p className={`mt-3 text-sm ${paragraphColor}`}>CGPA / 10</p>
              </div>

              <div className={`rounded-xl border ${borderColor} ${cardBg} p-7`}>
                <p className="text-2xl font-bold text-blue-400">B.E.</p>
                <p className={`mt-3 text-sm ${paragraphColor}`}>Computer Science</p>
              </div>

              <div className={`col-span-2 rounded-xl border ${borderColor} ${cardBg} p-7`}>
                <p className="font-semibold">Education</p>
                <p className={`mt-2 ${paragraphColor}`}>
                  Vivekanandha College of Technology for Women
                </p>
                <p className={`mt-2 text-sm ${mutedColor}`}>2023 – 2027</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="mx-auto max-w-7xl px-6 py-28 lg:px-12"
      >
        <p className="font-semibold tracking-[0.2em] text-blue-400">
          WHAT I WORK WITH
        </p>

        <h2 className="mt-4 text-4xl font-bold md:text-5xl">
          Technical Skills
        </h2>

        <p className={`mt-5 text-lg ${paragraphColor}`}>
          Technologies and concepts I have been learning and exploring.
        </p>

        <div className="mt-14 grid grid-cols-2 gap-5 md:grid-cols-4">
          {skills.map(([name, category]) => (
            <div
              key={name}
              className={`rounded-xl border ${borderColor} ${cardBg} p-7 transition hover:-translate-y-2 hover:border-blue-400/60`}
            >
              <h3 className="text-xl font-semibold">{name}</h3>
              <p className={`mt-3 text-sm ${mutedColor}`}>{category}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INTERNSHIP & CERTIFICATIONS */}
      <section className={`${alternateBg} px-6 py-28 lg:px-12`}>
        <div className="mx-auto max-w-7xl">
          <p className="font-semibold tracking-[0.2em] text-blue-400">
            MY JOURNEY
          </p>

          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            Internship & Certifications
          </h2>

          <div className="mt-14 grid gap-7 md:grid-cols-2">
            <div className={`rounded-2xl border ${borderColor} ${cardBg} p-9`}>
              <p className="text-sm font-semibold text-blue-400">
                INTERNSHIP TRAINING
              </p>

              <h3 className="mt-5 text-2xl font-bold">Data Analytics</h3>

              <p className={`mt-3 ${paragraphColor}`}>Appin Technology</p>

              <p className={`mt-5 leading-8 ${paragraphColor}`}>
                15-day training experience covering Python, data preprocessing,
                exploratory data analysis and data visualization.
              </p>
            </div>

            <div className={`rounded-2xl border ${borderColor} ${cardBg} p-9`}>
              <p className="text-sm font-semibold text-blue-400">
                CERTIFICATIONS
              </p>

              <h3 className="mt-5 text-2xl font-bold">
                Professional Learning
              </h3>

              <div className={`mt-5 space-y-5 ${paragraphColor}`}>
                <p>• NPTEL – Python for Data Science</p>
                <p>• IBM SkillsBuild – AI Fundamentals</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="mx-auto max-w-7xl px-6 py-28 lg:px-12"
      >
        <p className="font-semibold tracking-[0.2em] text-blue-400">
          MY WORK
        </p>

        <h2 className="mt-4 text-4xl font-bold md:text-5xl">
          Projects & Experiments
        </h2>

        <p className={`mt-5 text-lg ${paragraphColor}`}>
          A collection of projects and ideas I have been working on and exploring.
        </p>

        <div className="mt-14 grid gap-7 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.number}
              className={`rounded-2xl border ${borderColor} ${cardBg} p-8 transition hover:-translate-y-1 hover:border-blue-400/50`}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                  {project.category}
                </p>

                <span
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                    project.status === "Completed"
                      ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-500"
                      : "border-amber-400/30 bg-amber-400/10 text-amber-500"
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <div className="mt-5 flex items-start gap-4">
                <span className="text-3xl font-bold text-blue-400/70">
                  {project.number}
                </span>

                <h3 className="text-2xl font-bold leading-snug">
                  {project.title}
                </h3>
              </div>

              <div className="mt-6">
                <p className={`leading-8 ${paragraphColor}`}>
                  {project.description}
                </p>
              </div>

              <div className={`mt-7 border-t ${borderColor} pt-5`}>
                <h4 className={`text-xs font-semibold uppercase tracking-wider ${mutedColor}`}>
                  Technologies Used
                </h4>

                <p className={`mt-3 text-sm leading-7 ${paragraphColor}`}>
                  {project.technologies}
                </p>
              </div>

              {project.status === "Completed" && (
                <div className="mt-6">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400">
                    <span>▶</span> Demo video coming soon
                  </span>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className={`border-t ${borderColor} ${alternateBg} px-6 py-28 text-center`}
      >
        <p className="font-semibold tracking-[0.2em] text-blue-400">
          GET IN TOUCH
        </p>

        <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
          Let's Create Something Meaningful.
        </h2>

        <p className={`mx-auto mt-7 max-w-xl text-lg leading-8 ${paragraphColor}`}>
          I am open to opportunities where I can learn, contribute
          and grow as a technology professional.
        </p>

        <a
          href="mailto:dhivyagrm2005@gmail.com"
          className="mt-10 inline-block rounded-lg bg-blue-600 px-10 py-4 font-semibold text-white transition hover:bg-blue-500"
        >
          Get In Touch ↗
        </a>

        <div className="mx-auto mt-12 flex max-w-2xl flex-col items-center gap-6">
          <div className={`flex flex-wrap justify-center gap-2 ${paragraphColor}`}>
            <span>✉</span>
            <span className="font-semibold">Email:</span>
            <a
              href="mailto:dhivyagrm2005@gmail.com"
              className="hover:text-blue-400"
            >
              dhivyagrm2005@gmail.com
            </a>
          </div>

          <div className={`flex flex-wrap justify-center gap-2 ${paragraphColor}`}>
            <span>⌘</span>
            <span className="font-semibold">GitHub:</span>
            <a
              href="https://github.com/Dhivya323"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-400"
            >
              github.com/Dhivya323
            </a>
          </div>

          <div className={`flex flex-wrap justify-center gap-2 ${paragraphColor}`}>
            <span className="font-bold">in</span>
            <span className="font-semibold">LinkedIn:</span>
            <a
              href="https://linkedin.com/in/dhivya-r-031689298"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-400"
            >
              linkedin.com/in/dhivya-r-031689298
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={`border-t ${borderColor} px-6 py-8 text-center text-sm ${mutedColor}`}>
        © 2026 Dhivya R. Designed & Built with Next.js.
      </footer>
    </main>
  );
}
