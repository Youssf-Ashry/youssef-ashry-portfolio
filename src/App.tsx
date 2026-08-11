import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "./components/Header";
import Home from "./pages/Home";
import ProjectDetail from "./pages/ProjectDetail";
import { personal } from "./data/personal";
import {
  Code2 as Github,
  Network as Linkedin,
  Mail,
  ArrowUp,
} from "lucide-react";

function Footer() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <footer>
        <div>
          <b>{personal.name}</b>
          <span>{personal.title}</span>
        </div>
        <div>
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
          <a href={`mailto:${personal.email}`} aria-label="Email">
            <Mail />
          </a>
        </div>
        <small>© 2026 Youssef Ashry. All rights reserved.</small>
      </footer>
      <AnimatePresence>
        {showTop && (
          <motion.a
            initial={{ opacity: 0, scale: 0.75, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.75, y: 10 }}
            transition={{ duration: 0.2 }}
            className="to-top"
            href="#home"
            aria-label="Back to top"
          >
            <ArrowUp />
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
      </Routes>
      <Footer />
    </>
  );
}
