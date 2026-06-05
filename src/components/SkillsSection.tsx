import { motion } from "framer-motion";
import { Code2 } from "lucide-react";
import { featuredTech, skillGroups } from "./data";
import { cardMotion } from "./motion";
import { PortfolioSection } from "./PortfolioSection";
import { TechLogo } from "./TechLogo";

export function SkillsSection() {
  const marqueeTech = [...featuredTech, ...featuredTech];

  return (
    <PortfolioSection
      id="skills"
      eyebrow="04 / Technical Skills"
      title="A practical stack for AI-native products, real-time apps, and scalable backends."
      icon={<Code2 aria-hidden="true" />}
    >
      <motion.div variants={cardMotion} className="mb-10 overflow-hidden border border-ink/10 bg-white py-4 shadow-soft">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
          className="flex w-max gap-3 px-3 gap-y-8"
        >
          {marqueeTech.map((tech, index) => (
            <div
              key={`${tech}-${index}`}
              className="flex min-w-[180px] items-center gap-3 border border-ink/10 bg-paper px-4 py-3"
              aria-hidden={index >= featuredTech.length ? "true" : undefined}
            >
              <TechLogo name={tech} size="lg" />
              <span className="text-sm font-semibold text-ink/72">{tech}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <div className="space-y-14">
        {skillGroups.map((group, index) => (
          <motion.article
            key={group.name}
            variants={cardMotion}
            transition={{ duration: 0.55, delay: index * 0.06, ease: "easeOut" }}
            whileHover={{ y: -4 }}
            className="grid gap-7 border border-ink/10 bg-white px-5 py-7 shadow-soft sm:px-6 lg:grid-cols-[0.34fr_1fr] lg:items-start"
          >
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-semibold uppercase text-clay">{group.signal}</p>
              <h3 className="mt-2 text-2xl font-semibold leading-tight">{group.name}</h3>
              <p className="mt-4 text-sm leading-6 text-ink/62">{group.description}</p>
            </div>

            <div className="flex flex-wrap content-start gap-x-7 gap-y-5 py-1">
              {group.skills.map((skill, skillIndex) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.04 + skillIndex * 0.025, ease: "easeOut" }}
                  whileHover={{ y: -2 }}
                  className="group flex items-center gap-3"
                >
                  <TechLogo name={skill} />
                  <span className="text-base font-semibold leading-6 text-ink/70 transition group-hover:text-ink">{skill}</span>
                </motion.div>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </PortfolioSection>
  );
}
