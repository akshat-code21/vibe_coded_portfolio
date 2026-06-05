import { useEffect, useState } from "react";
import { EducationSection } from "./components/EducationSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { ProjectsSection } from "./components/ProjectsSection";
import { ScrollControls } from "./components/ScrollControls";
import { SkillsSection } from "./components/SkillsSection";
import type { Theme } from "./components/types";

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");

    if (savedTheme === "dark" || savedTheme === "light") {
      return savedTheme;
    }

    return "light";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  return (
    <main className="min-h-screen overflow-hidden bg-paper text-ink">
      <div className="site-grid fixed inset-0 -z-10 bg-[linear-gradient(90deg,rgba(28,34,31,0.04)_1px,transparent_1px),linear-gradient(rgba(28,34,31,0.04)_1px,transparent_1px)] bg-[size:44px_44px]" />
      <div className="mx-auto flex w-full max-w-7xl flex-col px-5 py-5 sm:px-8 lg:px-10">
        <Header theme={theme} onThemeChange={() => setTheme((t) => (t === "dark" ? "light" : "dark"))} />
        <EducationSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <Footer />
      </div>
      <ScrollControls />
    </main>
  );
}

export default App;
