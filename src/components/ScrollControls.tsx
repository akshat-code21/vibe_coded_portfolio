import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

const RADIUS = 24;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const SHOW_THRESHOLD = 300;

export function ScrollControls() {
  const [scrollY, setScrollY] = useState(0);
  const [maxScroll, setMaxScroll] = useState(1);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollY(y);
      setMaxScroll(max > 0 ? max : 1);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const progress = Math.min(scrollY / maxScroll, 1);
  const pctLeft = Math.round((1 - progress) * 100);
  const strokeOffset = CIRCUMFERENCE * (1 - progress);

  return (
    <AnimatePresence>
      {scrollY > SHOW_THRESHOLD && (
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          title={`${pctLeft}% of page remaining — scroll to top`}
          initial={{ opacity: 0, scale: 0.8, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 12 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="group fixed bottom-6 right-6 z-50 size-14"
        >
          {/* SVG progress ring — sits at the very edge of the 56px container */}
          <svg
            width="56"
            height="56"
            viewBox="0 0 56 56"
            className="absolute inset-0 -rotate-90"
            aria-hidden="true"
          >
            {/* track */}
            <circle cx="28" cy="28" r={RADIUS} fill="none" strokeWidth="2" className="stroke-ink/12" />
            {/* progress fill */}
            <circle
              cx="28"
              cy="28"
              r={RADIUS}
              fill="none"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={strokeOffset}
              className="stroke-lake transition-[stroke-dashoffset] duration-100 ease-linear"
            />
          </svg>

          {/* Inner circle — button face */}
          <span className="absolute inset-[5px] flex flex-col items-center justify-center rounded-full border border-ink/10 bg-white shadow-soft transition-colors duration-200 group-hover:border-lake group-hover:bg-lake">
            <ArrowUp
              className="size-3.5 text-ink/55 transition-colors duration-200 group-hover:text-white"
              aria-hidden="true"
            />
            <span className="mt-0.5 text-[9px] font-semibold leading-none tracking-wide text-ink/45 transition-colors duration-200 group-hover:text-white/80">
              {pctLeft}%
            </span>
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
