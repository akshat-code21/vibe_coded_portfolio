import { motion } from "framer-motion";
import { Mail } from "lucide-react";

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className="border-t border-ink/10 py-10"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase text-clay">Contact</p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">Let&apos;s build something useful.</h2>
          <a
            href="mailto:akshatsipany2106@gmail.com"
            className="mt-5 inline-flex items-center gap-3 text-lg font-semibold text-ink/72 transition hover:text-lake sm:text-xl"
          >
            <Mail className="size-5" aria-hidden="true" />
            akshatsipany2106@gmail.com
          </a>
        </div>
        <p className="border-t border-ink/10 pt-4 text-sm text-ink/52 md:border-t-0 md:pt-0">
          Akshat Sipany / AI systems + full-stack engineering
        </p>
      </div>
    </motion.footer>
  );
}
