import * as Icons from 'lucide-react';

function getIcon(name) {
  return Icons[name] || Icons.Code2;
}

export default function SkillCard({ category }) {
  const CategoryIcon = getIcon(category.icon);

  return (
    <article className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-purple-500/40 hover:bg-white/[0.05]">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-purple-500/10 p-3 text-purple-400">
          <CategoryIcon size={24} />
        </div>

        <h2 className="text-lg font-semibold text-white">
          {category.title}
        </h2>
      </div>

      <div className="grid gap-3">
        {category.skills.map((skill) => {
          const SkillIcon = getIcon(skill.icon);

          return (
            <div
              key={skill.name}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-black/20 p-3"
            >
              <div className="flex items-center gap-3">
                <SkillIcon size={18} className="shrink-0 text-purple-400" />
                <span className="text-sm text-zinc-200">
                  {skill.name}
                </span>
              </div>

              <span className="text-right text-xs text-zinc-400">
                {skill.level}
              </span>
            </div>
          );
        })}
      </div>
    </article>
  );
}
