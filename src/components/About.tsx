import { skills } from '../data/skills'

/**
 * 关于我：详细介绍 + 技能列表（PRD：关于我）。
 */
export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-14">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">关于我</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75">
            这里放你的详细介绍：经历、兴趣方向、擅长领域，以及你希望别人如何与你合作。
          </p>
        </div>
        <div className="hidden sm:block">
          <div className="h-px w-24 bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-amber-300" />
        </div>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="rounded-xl border border-white/10 bg-white/5 p-4"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="font-medium">{skill.name}</div>
              <div className="text-xs text-white/60">{skill.note}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

