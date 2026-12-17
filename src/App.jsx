import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Closer from "./components/Closer";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

// Temporary placeholder sections
const SECTIONS = ["education"];

function App() {
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem("theme") !== "light";
    } catch {
      return true;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      /* storage unavailable, ignore */
    }
  }, [isDark]);

  return (
    <div className="min-h-screen">
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main>
        <Hero />

        <About />

        <Skills />

        <Projects />

        {SECTIONS.map((id) => (
          <section
            key={id}
            id={id}
            className="flex min-h-screen items-center justify-center border-t border-line"
          >
            <h2 className="text-4xl font-bold capitalize tracking-tight">
              {id}{" "}
              <span className="font-mono text-sm font-normal text-muted">
                (temporary)
              </span>
            </h2>
          </section>
        ))}

        <Closer />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
