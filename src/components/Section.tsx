import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

type Props = {
  id: string;
  script?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  light?: boolean;
};

export default function Section({ id, script, title, subtitle, children, className, light }: Props) {
  return (
    <section
      id={id}
      className={cn(
        "relative z-10 mx-auto w-full max-w-6xl scroll-mt-8 px-5 py-24 sm:px-8 sm:py-32",
        className
      )}
    >
      {(script || title || subtitle) && (
        <div className="mb-14 text-center sm:mb-20">
          {script && (
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8 }}
              className={cn(
                "font-script text-4xl sm:text-6xl",
                light ? "text-berry-500" : "text-blush-400 text-glow-soft"
              )}
            >
              {script}
            </motion.p>
          )}
          {title && (
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className={cn(
                "mt-3 font-display text-4xl font-bold sm:text-6xl",
                light ? "text-rose-900" : "text-white text-glow"
              )}
            >
              {title}
            </motion.h2>
          )}
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className={cn(
                "mx-auto mt-5 max-w-2xl text-sm sm:text-base",
                light ? "text-rose-800/70" : "text-white/60"
              )}
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      )}
      {children}
    </section>
  );
}
