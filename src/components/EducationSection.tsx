import { motion } from "framer-motion";
import { BookOpen, GraduationCap, MapPin } from "lucide-react";
import { education } from "./data";
import { cardMotion } from "./motion";
import { PortfolioSection } from "./PortfolioSection";

export function EducationSection() {
  return (
    <PortfolioSection
      id="education"
      eyebrow="01 / Education"
      title="Computer science foundations with a product-builder rhythm."
      icon={<GraduationCap aria-hidden="true" />}
    >
      <div className="grid gap-4 md:grid-cols-2">
        {education.map((item, index) => (
          <motion.article
            key={item.school}
            variants={cardMotion}
            transition={{ duration: 0.55, delay: index * 0.08, ease: "easeOut" }}
            whileHover={{ y: -5 }}
            className="border border-ink/10 bg-white p-6 shadow-soft"
          >
            <div className="mb-8 flex items-start justify-between gap-4">
              <span className="inline-flex size-11 items-center justify-center bg-wheat/75 text-ink">
                <BookOpen className="size-5" aria-hidden="true" />
              </span>
              <span className="text-right text-sm font-semibold text-lake">{item.period}</span>
            </div>
            <h3 className="text-2xl font-semibold leading-tight">{item.school}</h3>
            <p className="mt-2 flex items-center gap-2 text-sm text-ink/58">
              <MapPin className="size-4" aria-hidden="true" />
              {item.location}
            </p>
            <div className="mt-6 border-t border-ink/10 pt-5">
              <p className="font-medium">{item.program}</p>
              <p className="mt-1 text-sm text-ink/58">{item.score}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </PortfolioSection>
  );
}
