import { motion } from "framer-motion";
import { BriefcaseBusiness, Sparkles } from "lucide-react";
import { experience } from "./data";
import { cardMotion } from "./motion";
import { CompanyLogo } from "./CompanyLogo";
import { PortfolioSection } from "./PortfolioSection";

export function ExperienceSection() {
  return (
    <PortfolioSection
      id="experience"
      eyebrow="02 / Experience"
      title="Internships across AI interviews, growth tooling, and real-time systems."
      icon={<BriefcaseBusiness aria-hidden="true" />}
    >
      <div className="space-y-10">
        {experience.map((item, index) => (
          <motion.article
            key={item.company}
            variants={cardMotion}
            transition={{ duration: 0.55, delay: index * 0.08, ease: "easeOut" }}
            className="grid gap-6 border border-ink/10 bg-white p-5 shadow-soft lg:grid-cols-[0.75fr_1.25fr]"
          >
            <div>
              <CompanyLogo logo={item.logo} fallback={item.company} />
              <p className="mt-6 text-sm font-semibold uppercase text-clay">{item.period}</p>
              <h3 className="mt-3 text-2xl font-semibold">{item.company}</h3>
              <p className="mt-2 text-ink/58">{item.role}</p>
            </div>
            <ul className="space-y-3">
              {item.points.map((point) => (
                <li key={point} className="flex gap-3 text-[15px] leading-7 text-ink/72">
                  <Sparkles className="mt-1.5 size-4 shrink-0 text-lake" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </PortfolioSection>
  );
}
