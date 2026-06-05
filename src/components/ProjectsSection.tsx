import { motion } from "framer-motion";
import { Code2, Layers3 } from "lucide-react";
import { projects } from "./data";
import { cardMotion } from "./motion";
import { PortfolioSection } from "./PortfolioSection";
import { TextLink } from "./TextLink";

export function ProjectsSection() {
  return (
    <PortfolioSection
      id="projects"
      eyebrow="03 / Projects"
      title="Applied AI and real-time web products with production-minded architecture."
      icon={<Layers3 aria-hidden="true" />}
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.article
            key={project.name}
            variants={cardMotion}
            transition={{ duration: 0.55, delay: index * 0.08, ease: "easeOut" }}
            whileHover={{ y: -5 }}
            className="flex min-h-[520px] flex-col border border-ink/10 bg-white p-5 shadow-soft"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-3xl font-semibold">{project.name}</h3>
                <p className="mt-3 text-[15px] leading-7 text-ink/65">{project.summary}</p>
              </div>
              <span className="inline-flex size-11 shrink-0 items-center justify-center bg-lake text-white">
                <Code2 className="size-5" aria-hidden="true" />
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="border border-ink/10 bg-paper px-2.5 py-1 text-xs font-medium text-ink/66">
                  {tech}
                </span>
              ))}
            </div>

            <ul className="mt-6 flex-1 space-y-3">
              {project.points.map((point) => (
                <li key={point} className="text-sm leading-6 text-ink/68">
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-ink/10 pt-5">
              <TextLink href={project.repo}>GitHub Repo</TextLink>
              <TextLink href={project.live}>Live Link</TextLink>
            </div>
          </motion.article>
        ))}
      </div>
    </PortfolioSection>
  );
}
