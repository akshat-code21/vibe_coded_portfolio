import { motion } from "framer-motion";
import { sectionMotion } from "./motion";

export function PortfolioSection({
  id,
  eyebrow,
  title,
  icon,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
      variants={sectionMotion}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="scroll-mt-28 border-t border-ink/10 py-14 md:py-20"
    >
      <div className="mb-8 grid gap-5 gap-y-8! lg:grid-cols-[0.45fr_1fr] lg:items-end">
        <div className="flex items-center gap-3 gap-y-8!">
          <span className="inline-flex size-10 items-center justify-center border border-ink/10 bg-white text-lake shadow-soft">
            {icon}
          </span>
          <p className="text-sm font-semibold uppercase text-ink/54">{eyebrow}</p>
        </div>
        <h2 className="max-w-4xl text-4xl font-semibold leading-[1.05] text-ink sm:text-5xl lg:text-6xl">{title}</h2>
      </div>
      <motion.div variants={{ visible: { transition: { staggerChildren: 0.07 } } }}>{children}</motion.div>
    </motion.section>
  );
}
