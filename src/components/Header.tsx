import { useEffect, useState } from "react";
import { Menu, X, Code2 as Github, Network as Linkedin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { personal } from "../data/personal";
const nav = [
  "Home",
  "About",
  "Skills",
  "Experience",
  "Projects",
  "Education",
  "Certificates",
  "Contact",
];
export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const go = (n: string) => {
    setOpen(false);
    document
      .getElementById(n.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(() => {
    const items = nav
      .map((n) => document.getElementById(n.toLowerCase()))
      .filter(Boolean) as Element[];
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            setActive(
              entry.target.id[0].toUpperCase() + entry.target.id.slice(1),
            );
        }),
      { rootMargin: "-35% 0px -55% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
  return (
    <header>
      <a className="brand" href="#home" onClick={() => go("Home")}>
        <i />
        YA<span>.</span>
      </a>
      <nav>
        {nav.map((n) => (
          <button
            className={active === n ? "active" : ""}
            key={n}
            onClick={() => go(n)}
          >
            {n}
            {active === n && <motion.i layoutId="nav-active" />}
          </button>
        ))}
      </nav>
      <div className="social">
        <a
          href={personal.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <Github />
        </a>
        <a
          href={personal.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <Linkedin />
        </a>
      </div>
      <button
        className="menu"
        aria-label="Toggle navigation"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-nav"
            initial={{ opacity: 0, y: -14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.99 }}
            transition={{ duration: 0.22 }}
          >
            {nav.map((n, i) => (
              <motion.button
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.035 }}
                key={n}
                onClick={() => go(n)}
              >
                {n}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
