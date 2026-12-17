import { ArrowDownRight, ArrowUpRight, Github, Mail, Phone, MapPin } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

const skillGroups = [
  { title: "Languages & frameworks", items: ["PHP", "CodeIgniter 4", ".NET", "Node.js", "FastAPI", "React", "Next.js", "Angular", "Flutter", "React Native", "Dart", "Java", "Kotlin", "TypeScript", "JavaScript", "Python", "C", "SQL"] },
  { title: "Frontend, UI/UX & SEO", items: ["HTML5", "CSS3", "Tailwind CSS", "Bootstrap 5", "SCSS", "Figma", "Photoshop", "Wireframing", "UI/UX planning", "SEO optimization"] },
  { title: "Databases, cloud & DevOps", items: ["PostgreSQL", "MySQL", "Microsoft SQL Server", "Oracle SQL", "MongoDB", "Cloud Firestore", "Firebase", "SQLite", "Hive", "Isar", "AWS", "Docker", "Git", "GitHub", "GitLab", "OpenVPN", "Domain & DNS", "Cloud deployment"] },
  { title: "Engineering & delivery", items: ["REST APIs", "Database normalization", "OOP", "Data structures & algorithms", "SDLC", "Agile", "Technical documentation", "Stakeholder presentations", "AI-assisted development", "Technical support"] },
];

const experience = [
  { role: "Software Engineer", company: "Rashtra Deepika Ltd.", place: "Kottayam, Kerala", dates: "Jun 2026 — Present", points: ["Develop and maintain web applications and internal software systems using PHP (CodeIgniter 4) and .NET.", "Maintain reliable database and application performance.", "Prepare technical documentation and stakeholder presentations, and support end-users through software, hardware and OS troubleshooting."] },
  { role: "Full Stack Developer", company: "Compass", place: "Kottayam, Kerala", dates: "Jan 2024 — Jan 2026", points: ["Built responsive web applications with React, Next.js and Angular, plus mobile applications using Java, Kotlin and React Native.", "Engineered and optimized RESTful APIs and backend services for web and mobile products.", "Contributed across the product lifecycle, from wireframing and system architecture through testing and cloud deployment."] },
  { role: "Product Engineer", company: "Deienami Private Limited", place: "India", dates: "Apr 2023 — Dec 2023", points: ["Developed and deployed cross-platform mobile applications using Flutter.", "Integrated Microsoft SQL Server and local databases including SQLite and Hive for offline-capable data syncing and state management across 3+ enterprise projects.", "Collaborated on feature releases, UI refinement, bug resolution and code quality."] },
];

const projects = [
  { number: "01", name: "Deepika News Portal & CMS", category: "Publishing platform", description: "A news publishing portal and content management system supporting editorial workflows, content moderation, and media and page management.", details: ["Authentication, role-based access control and granular permissions.", "Integrated Gemini models and translation APIs.", "Worked with DevOps and VPN workflows for production delivery."], stack: "PHP · CodeIgniter 4 · MySQL · Oracle SQL · REST APIs · AWS · Docker · Gemini APIs" },
  { number: "02", name: "Multi-Tenant ERP Platform", category: "Enterprise software", description: "A multi-tenant ERP platform spanning 7+ modules, designed around tenant data isolation and role-based access control.", details: ["Dashboards and workflows for billing and subscriptions, accounting, inventory and operations.", "Automated reporting and responsive interfaces.", "Frontend and backend work across React, Next.js, Angular and Node.js."], stack: "React · Next.js · Angular · Node.js · TypeScript · PostgreSQL · Tailwind CSS · Docker" },
  { number: "03", name: "Notespaedia", category: "Web & mobile application", description: "A cross-platform note-taking and study/reference platform for structured content organization and cross-device syncing.", details: ["Web and mobile application experience.", "UI modernization and migration to a refreshed interface.", "Improved navigation, search experience and usability."], stack: "Flutter · React Native · React · Next.js · REST APIs · Firebase · Cloud Firestore" },
  { number: "04", name: "Personal Web Hub & Companion Apps", category: "Personal product", description: "A personal web hub and companion mobile apps for daily task tracking, utilities and AI-assisted workflows.", details: ["Responsive web UI/UX with SEO and performance optimization.", "Offline-capable mobile features.", "Integrations with AI APIs and local storage."], stack: "React · Next.js · Tailwind CSS · Flutter · Android · AI APIs · GitHub" },
];

const education = [
  { degree: "Master of Computer Applications (MCA)", subject: "Computer Science", institution: "APJ Abdul Kalam Technological University, Thiruvananthapuram", dates: "Oct 2021 — Mar 2023", result: "7.5 CGPA" },
  { degree: "Bachelor of Science (B.Sc.)", subject: "Computer Science", institution: "Mahatma Gandhi University, Kottayam", dates: "Jul 2018 — Apr 2021", result: "6.5 CGPA" },
  { degree: "Higher Secondary (+2)", subject: "Computer Science · Sacred Heart Higher Secondary School, Changanacherry", institution: "Kerala", dates: "Jul 2017 — Mar 2018", result: "75%" },
  { degree: "SSLC", subject: "Sacred Heart High School, Changanacherry", institution: "Board of Public Examinations, Kerala", dates: "Jun 2015 — Mar 2016", result: "90%" },
];

export default function Home() {
  return <main id="main-content" tabIndex={-1}>\n    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="wrap flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center justify-between"><a href="#home" className="font-semibold tracking-tight" aria-label="Richu Antony, home">RA<span className="accent" aria-hidden="true">.</span></a><div className="flex items-center gap-4 sm:hidden"><ThemeToggle /><a href="https://github.com/Richu-Antony" target="_blank" rel="noreferrer" className="text-sm text-zinc-300" aria-label="Visit Richu Antony on GitHub (opens in a new tab)">GitHub ↗</a></div></div>
      <nav className="flex w-full gap-5 overflow-x-auto pb-2 text-xs text-zinc-400 sm:w-auto sm:pb-0 sm:text-sm" aria-label="Main navigation">
        <a className="shrink-0" href="#about">About</a><a className="shrink-0" href="#experience">Experience</a><a className="shrink-0" href="#work">Projects</a><a className="shrink-0" href="#skills">Skills</a><a className="shrink-0" href="#education">Education</a><a className="shrink-0" href="#contact">Contact</a>
      </nav>
      <div className="hidden items-center gap-4 sm:flex"><ThemeToggle /><a href="https://github.com/Richu-Antony" target="_blank" rel="noreferrer" className="text-sm text-zinc-300">GitHub ↗</a></div>
    </header>

    <section id="home" className="wrap flex min-h-[78vh] flex-col justify-center py-24">
      <div className="eyebrow mb-8 flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-lime-300" aria-hidden="true" /> Open to software engineering opportunities</div>
      <p className="mb-5 text-sm text-zinc-400">Hello, I’m Richu Antony.</p>
      <h1 className="max-w-5xl text-5xl font-semibold leading-[1.02] tracking-[-.065em] sm:text-7xl md:text-8xl">Engineering<br />with <span className="accent">purpose.</span></h1>
      <p className="mt-8 max-w-3xl text-base leading-8 text-zinc-400 sm:text-lg">Full Stack, Mobile & Systems Software Engineer with 3+ years of experience building web applications, cross-platform mobile products, REST APIs and enterprise ERP systems.</p>
      <div className="mt-10 flex flex-wrap gap-4">
        <a href="#work" className="inline-flex items-center gap-3 rounded-full bg-lime-300 px-6 py-3 text-sm font-semibold text-zinc-950">Explore my work <ArrowUpRight size={17} /></a>
        <a href="#contact" className="inline-flex items-center gap-3 rounded-full border border-white/15 px-6 py-3 text-sm">Get in touch <ArrowDownRight size={17} /></a>
      </div>
      <div className="mt-20 grid max-w-3xl grid-cols-2 gap-6 border-t border-white/10 pt-6 sm:grid-cols-3">
        <div><div className="text-3xl font-semibold">3<span className="accent">+</span></div><div className="mt-1 text-xs text-zinc-500">Years of experience</div></div>
        <div><div className="text-3xl font-semibold">Web + Mobile</div><div className="mt-1 text-xs text-zinc-500">End-to-end product development</div></div>
        <div className="col-span-2 sm:col-span-1"><div className="flex items-center gap-2 text-xl font-semibold"><MapPin size={17} className="accent" /> Kerala, India</div><div className="mt-1 text-xs text-zinc-500">Based in Kottayam</div></div>
      </div>
    </section>

    <section id="about" className="section"><div className="wrap">
      <div className="eyebrow">01 / About</div>
      <div className="grid gap-10 md:grid-cols-[.8fr_1.2fr]">
        <h2 className="section-title">Building across the stack, from <span className="accent">interface to infrastructure.</span></h2>
        <div className="pt-5 text-base leading-8 text-zinc-400">
          <p>I’m a software engineer working across full-stack web development, mobile applications and internal business systems. My experience includes designing and integrating RESTful APIs, relational and local databases, multi-tenant ERP workflows, and responsive user interfaces.</p>
          <p className="mt-5">I have contributed to products from early UI/UX planning and system architecture through implementation, testing, deployment and ongoing support. I also use AI-assisted development and prompt engineering as practical tools to accelerate problem-solving.</p>
          <p className="mt-5 text-sm text-zinc-500">I value maintainable code, thoughtful product experiences, dependable systems and clear technical communication.</p>
        </div>
      </div>
    </div></section>

    <section id="experience" className="section"><div className="wrap">
      <div className="eyebrow">02 / Experience</div><h2 className="section-title">Where I’ve <span className="accent">worked.</span></h2>
      <div className="space-y-5">{experience.map((job) => <article key={job.company} className="card grid gap-5 p-6 sm:grid-cols-[.7fr_1.3fr] sm:p-8">
        <div><p className="eyebrow">{job.dates}</p><h3 className="mt-3 text-xl font-semibold">{job.role}</h3><p className="mt-1 text-zinc-300">{job.company}</p><p className="mt-1 text-sm text-zinc-500">{job.place}</p></div>
        <ul className="space-y-3 text-sm leading-7 text-zinc-400">{job.points.map((point) => <li key={point} className="flex gap-3"><span className="accent">↗</span><span>{point}</span></li>)}</ul>
      </article>)}</div>
    </div></section>

    <section id="work" className="section"><div className="wrap">
      <div className="eyebrow">03 / Selected work</div><h2 className="section-title">Products and systems I’ve <span className="accent">helped build.</span></h2>
      <div className="grid gap-4">{projects.map((project) => <article key={project.number} className="card grid gap-5 p-6 transition hover:border-lime-300/40 sm:grid-cols-[64px_1fr] sm:p-8">
        <span className="eyebrow">{project.number}</span><div>
          <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-2xl font-medium tracking-tight">{project.name}</h3><span className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-500">{project.category}</span></div>
          <p className="mt-3 max-w-3xl leading-7 text-zinc-400">{project.description}</p>
          <ul className="mt-4 grid gap-2 text-sm leading-6 text-zinc-400 sm:grid-cols-2">{project.details.map((detail) => <li key={detail} className="flex gap-2"><span className="accent">•</span>{detail}</li>)}</ul>
          <p className="mt-5 font-mono text-xs leading-6 text-lime-200/80">{project.stack}</p>
        </div>
      </article>)}</div>
      <p className="mt-6 text-xs text-zinc-500">Project descriptions are based on the experience and project details in my resume. Public demos and source links can be added where available.</p>
    </div></section>

    <section id="skills" className="section"><div className="wrap">
      <div className="eyebrow">04 / Technical skills</div><h2 className="section-title">A broad toolkit for <span className="accent">real-world engineering.</span></h2>
      <div className="grid gap-8 md:grid-cols-2">{skillGroups.map((group) => <div key={group.title} className="card p-6"><h3 className="mb-5 text-lg font-medium">{group.title}</h3><div className="flex flex-wrap gap-2">{group.items.map((skill) => <span key={skill} className="pill">{skill}</span>)}</div></div>)}</div>
    </div></section>

    <section id="education" className="section"><div className="wrap">
      <div className="eyebrow">05 / Education & certifications</div><h2 className="section-title">Learning that shaped <span className="accent">my foundation.</span></h2>
      <div className="grid gap-4 md:grid-cols-2">{education.map((item) => <article key={item.degree} className="card p-6"><p className="eyebrow">{item.dates}</p><h3 className="mt-3 text-lg font-semibold">{item.degree}</h3><p className="mt-1 text-sm text-zinc-300">{item.subject}</p><p className="mt-2 text-sm text-zinc-500">{item.institution}</p><p className="mt-4 text-sm text-lime-200">{item.result}</p></article>)}</div>
      <div className="mt-8 card p-6"><h3 className="text-lg font-medium">NPTEL Certifications</h3><ul className="mt-4 grid gap-3 text-sm text-zinc-400 sm:grid-cols-2"><li>Database Management Systems <span className="text-zinc-600">· 2022</span></li><li>Cloud Computing <span className="text-zinc-600">· 2022</span></li></ul></div>
    </div></section>

    <section id="contact" className="section"><div className="wrap">
      <div className="eyebrow">06 / Contact</div><h2 className="section-title">Have a good problem?<br /><span className="accent">Let’s solve it.</span></h2>
      <p className="max-w-xl leading-7 text-zinc-400">I’m open to software engineering opportunities, interesting collaborations and conversations about building useful products.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="mailto:richuantony38@gmail.com" className="inline-flex items-center gap-3 rounded-full bg-lime-300 px-6 py-3 font-semibold text-zinc-950"><Mail size={17} /> Email me <ArrowUpRight size={16} /></a>
        <a href="tel:+919188793094" className="inline-flex items-center gap-3 rounded-full border border-white/15 px-6 py-3 text-sm"><Phone size={17} /> +91 9188793094</a>
      </div>
      <div className="mt-10 flex gap-5 text-sm text-zinc-400"><a className="inline-flex items-center gap-2" href="https://github.com/Richu-Antony" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a></div>
    </div></section>
    <footer className="wrap flex flex-col gap-3 py-8 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} Richu Antony. Built with care.</span><a href="#home">Back to top ↑</a></footer>
  </main>;
}
