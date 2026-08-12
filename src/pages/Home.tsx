// @ts-nocheck
import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  Database,
  Download,
  Mail,
  MapPin,
  Send,
  Server,
  Terminal,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { personal } from "../data/personal";
import { projects } from "../data/projects";
import { certificates, experience, skillGroups } from "../data/content";
import { Reveal } from "../components/Reveal";
import { ImageFallback } from "../components/ImageFallback";
const Github = Code2;
const Linkedin = Server;
const SectionTitle = ({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) => (
  <Reveal className="section-title">
    <p>{eyebrow}</p>
    <h2>{title}</h2>
    {copy && <span>{copy}</span>}
  </Reveal>
);
const tags = (items: readonly string[]) => (
  <div className="tags">
    {items.map((x) => (
      <span key={x}>{x}</span>
    ))}
  </div>
);
export default function Home() {
  const reduce = useReducedMotion();
  const [formState, setFormState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const featured = projects.filter((p) => p.featured);
  return (
    <main>
      <section id="home" className="hero">
        <div className="hero-copy">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="eyebrow"
          >
            Available for opportunities <i />
          </motion.p>
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Youssef
            <br />
            <em>Ashry.</em>
          </motion.h1>
          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Full-Stack Developer
          </motion.h2>
          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="lede"
          >
            Building modern, scalable web applications from database to
            frontend.
          </motion.p>
          <motion.div
            className="actions"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <a className="button primary" href="#projects">
              View my work <ArrowDownRight />
            </a>
            <a className="button" href={personal.cv} download>
              Download CV <Download />
            </a>
          </motion.div>
          <div className="hero-links">
            <a href={personal.github} target="_blank" rel="noreferrer">
              <Github /> GitHub
            </a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer">
              <Linkedin /> LinkedIn
            </a>
          </div>
        </div>
        <motion.div
          className="terminal"
          initial={reduce ? false : { opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.25, duration: 0.65 }}
        >
          <div className="terminal-bar">
            <span />
            <span />
            <span />
            <b>youssef@portfolio:~</b>
          </div>
          <pre>
            <code>
              <i>$</i> whoami{`\n`}
              <strong>Youssef Ashry</strong>
              {`\n\n`}
              <i>$</i> focus --today{`\n`}Full-stack applications{`\n`}RESTful
              APIs &amp; databases{`\n`}Clean, maintainable code{`\n\n`}
              <i>$</i> <b className="cursor">_</b>
            </code>
          </pre>
          <div className="terminal-stack">
            <span>Node.js</span>
            <span>Nest.js</span>
            <span>Laravel</span>
            <span>Angular</span>
            <span>React</span>
            <span>MongoDB</span>
          </div>
        </motion.div>
        <a className="scroll" href="#about">
          Scroll to explore <ArrowDownRight />
        </a>
      </section>
      <section id="about">
        <SectionTitle
          eyebrow="01 / About"
          title="A full-stack perspective, grounded in the details."
        />
        <div className="about-grid">
          <Reveal>
            <p className="large-copy">
              I’m a Computer Science student and Full-Stack Developer with
              hands-on experience in <strong>MEAN Stack</strong> and{" "}
              <strong>Laravel</strong> development.
            </p>
            <p>{personal.bio}</p>
          </Reveal>
          <Reveal className="focus-list">
            {[
              ["Full-Stack Development", Code2],
              ["Backend & REST APIs", Server],
              ["Modern Frontend Development", Terminal],
              ["Database Design", Database],
            ].map(([x, Icon]) => {
              const C = Icon as typeof Code2;
              return (
                <div key={x}>
                  <C />
                  <span>{x}</span>
                  <ArrowUpRight />
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>
      <section id="skills" className="tinted">
        <SectionTitle
          eyebrow="02 / Toolkit"
          title="Technologies I use to ship thoughtful products."
          copy="A practical stack across application layers — selected for the problem, not a percentage."
        />
        <div className="skills-grid">
          {skillGroups.map(([group, items]) => (
            <Reveal className="skill-group" key={group}>
              <h3>{group}</h3>
              {tags(items)}
            </Reveal>
          ))}
        </div>
      </section>
      <section id="experience">
        <SectionTitle
          eyebrow="03 / Experience"
          title="Learning by building in real environments."
        />
        <div className="timeline">
          {experience.map(([date, role, org, location, description, tech]) => (
            <Reveal className="timeline-item" key={role}>
              <div className="date">{date}</div>
              <div>
                <h3>{role}</h3>
                <p className="company">
                  {org} <span>·</span> {location}
                </p>
                <p>{description}</p>
                {tags(tech)}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section id="projects" className="projects">
        <SectionTitle
          eyebrow="04 / Selected work"
          title="Building products from the data model up."
          copy="Selected projects built across full-stack development, backend APIs, and database-driven applications."
        />
        {featured.map((project, i) => (
          <Reveal
            className={`feature ${i % 2 ? "reverse" : ""}`}
            key={project.slug}
          >
            <div className="project-art">
              <ImageFallback
                src={project.image}
                alt={`${project.title} interface`}
              />
              <div className="art-label">
                0{i + 1} — {project.category}
              </div>
            </div>
            <div className="project-copy">
              <p>{project.category}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {tags(project.technologies)}
              <Link className="text-link" to={`/projects/${project.slug}`}>
                Explore case study <ArrowUpRight />
              </Link>
            </div>
          </Reveal>
        ))}
      </section>
      <section id="education" className="tinted">
        <SectionTitle
          eyebrow="05 / Education"
          title="A solid academic foundation."
        />
        <Reveal className="education">
          <div>
            <span className="year">2023 — 2027</span>
            <h3>Shorouk Academy</h3>
            <p>BSc in Computer &amp; Information Sciences · Computer Science</p>
          </div>
          <div className="expected">
            Expected graduation <strong>2027</strong>
            <small>Cairo, Egypt</small>
          </div>
        </Reveal>
        <div id="certificates" className="cert-wrap">
          <SectionTitle
            eyebrow="06 / Credentials"
            title="Focused learning, applied in practice."
          />
          <div className="certificate-grid">
            {certificates.map(([name, from, year, body]) => (
              <Reveal className="certificate" key={name}>
                <span>{year || "Course"}</span>
                <h3>{name}</h3>
                <p className="company">{from}</p>
                <p>{body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section id="github" className="github">
        <Reveal>
          <p className="eyebrow">07 / Open source</p>
          <h2>Find the code behind the work.</h2>
          <p>
            Explore Youssef’s public repositories, including project source and
            ongoing learning work.
          </p>
          <a
            className="button primary"
            href={personal.github}
            target="_blank"
            rel="noreferrer"
          >
            Visit GitHub <Github />
          </a>
        </Reveal>
        <a
          className="git-mark"
          href={personal.github}
          target="_blank"
          rel="noreferrer"
        >
          <Github />
        </a>
      </section>
      <section id="contact">
        <SectionTitle
          eyebrow="08 / Contact"
          title="Let’s build something great."
          copy="Whether you have a role, a project, or simply want to connect, my inbox is open."
        />
        <div className="contact-grid">
          <Reveal className="contact-details">
            <a href={`mailto:${personal.email}`}>
              <Mail />
              <span>
                Email<small>{personal.email}</small>
              </span>
              <ArrowUpRight />
            </a>
            <a href={`tel:${personal.phone}`}>
              <Send />
              <span>
                Phone<small>{personal.phone}</small>
              </span>
              <ArrowUpRight />
            </a>
            <div>
              <MapPin />
              <span>
                Based in<small>{personal.location}</small>
              </span>
            </div>
          </Reveal>
          <Reveal>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                window.location.href = `mailto:${personal.email}?subject=${encodeURIComponent(`Portfolio contact from ${f.get("name")}`)}&body=${encodeURIComponent(String(f.get("message")) + "\n\nReply to: " + f.get("email"))}`;
              }}
            >
              <label>
                Name
                <input name="name" required placeholder="Your name" />
              </label>
              <label>
                Email
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                />
              </label>
              <label>
                Message
                <textarea
                  name="message"
                  required
                  placeholder="Tell me about your project or opportunity."
                  rows={4}
                />
              </label>
              <button className="button primary" type="submit">
                Send message <ArrowUpRight />
              </button>
            </form>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
