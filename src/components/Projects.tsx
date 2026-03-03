import { projects } from '../data/projects'

/**
 * 项目展示：项目卡片列表（PRD：项目展示）。
 */
export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-14">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">项目展示</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75">
            选 2-6 个最能代表你的项目，突出影响与结果，并保证链接可点击。
          </p>
        </div>
        <div className="hidden sm:block">
          <div className="h-px w-24 bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-amber-300" />
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <a
            key={project.name}
            href={project.linkUrl}
            target="_blank"
            rel="noreferrer"
            className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-white/20 hover:bg-white/[0.07]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-base font-semibold tracking-tight">
                  {project.name}
                </div>
                <div className="mt-2 text-sm leading-relaxed text-white/75">
                  {project.description}
                </div>
              </div>
              <div className="shrink-0 text-white/50 transition group-hover:text-white/80">
                ↗
              </div>
            </div>

            {project.imageUrl ? (
              <img
                src={project.imageUrl}
                alt={`${project.name} 截图`}
                loading="lazy"
                className="mt-4 aspect-video w-full rounded-xl border border-white/10 object-cover"
              />
            ) : (
              <div className="mt-4 aspect-video w-full rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/0" />
            )}

            <div className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-black/20 px-2.5 py-1 text-xs text-white/75"
                >
                  {t}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

