import {
  motion,
  useReducedMotion
} from "framer-motion";

import * as Icons from "lucide-react";

export default function SkillCard({ category }) {
  const reduceMotion = useReducedMotion();

  const CategoryIcon =
    Icons[category.icon] || Icons.Code2;

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4 }}
      whileHover={reduceMotion ? {} : { y: -5 }}
      className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-purple-500/40"
    >
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-purple-500/10 p-3 text-purple-400">
          <CategoryIcon size={24} />
        </div>

        <h2 className="text-lg font-semibold text-white">
          {category.title}
        </h2>
      </div>

      <div className="grid gap-3">
        {category.skills.map((skill, index) => {
          const SkillIcon =
            Icons[skill.icon] || Icons.Code2;

          return (
            <motion.div
              key={skill.name}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, x: -8 }
              }
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.3,
                delay: reduceMotion
                  ? 0
                  : Math.min(index * 0.05, 0.25)
              }}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-black/20 p-3 transition hover:border-purple-500/30"
            >
              <div className="flex items-center gap-3">
                <SkillIcon
                  size={18}
                  className="shrink-0 text-purple-400"
                />

                <span className="text-sm text-zinc-200">
                  {skill.name}
                </span>
              </div>

              <span className="text-right text-xs text-zinc-400">
                {skill.level}
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.article>
  );
}
