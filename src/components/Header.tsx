import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { navItems } from "./data";
import { IconLink } from "./IconLink";
import { ThemeToggle } from "./ThemeToggle";
import type { Theme } from "./types";

export function Header({ theme, onThemeChange }: { theme: Theme; onThemeChange: () => void }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="sticky top-4 z-40 mb-8 flex flex-col gap-4 border border-ink/10 bg-paper/88 px-4 py-3 shadow-soft backdrop-blur md:flex-row md:items-center md:justify-between"
    >
      <a href="#education" className="flex min-w-0 items-center gap-3" aria-label="Akshat Sipany portfolio home">
        <img
          src="https://media.licdn.com/dms/image/v2/D5603AQF8U6xj4MDd9A/profile-displayphoto-shrink_800_800/B56ZSoDd2XHsAc-/0/1737986269567?e=1782345600&v=beta&t=kTJAG_VnR0mEeILSuhi0NnWLd-DSMG0J5finjeC5lFk"
          alt="Akshat Sipany"
          className="size-12 shrink-0 border border-ink/10 object-cover"
        />
        <div className="min-w-0">
          <p className="truncate text-lg font-semibold uppercase tracking-[0.08em]">Akshat Sipany</p>
          <p className="truncate text-sm text-ink/62">AI systems + full-stack engineering</p>
        </div>
      </a>

      <nav className="flex flex-wrap items-center gap-2 text-sm font-medium text-ink/68" aria-label="Primary navigation">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="border border-transparent px-3 py-2 transition hover:border-ink/15 hover:bg-white hover:text-ink"
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <ThemeToggle theme={theme} onClick={onThemeChange} />
        <IconLink href="mailto:akshatsipany2106@gmail.com" label="Email Akshat">
          <Mail aria-hidden="true" />
        </IconLink>
        <IconLink href="https://www.linkedin.com/in/akshat-sipany-a56122237/" label="LinkedIn profile">
          <Linkedin aria-hidden="true" />
        </IconLink>
        <IconLink href="http://github.com/akshat-code21" label="GitHub profile">
          <Github aria-hidden="true" />
        </IconLink>
      </div>
    </motion.header>
  );
}
