/**
 * 首屏：大标题 + 简介 + 头像（PRD：首页）。
 */
export function Hero() {
  return (
    <section id="top" className="scroll-mt-24 py-14 sm:py-18">
      <div className="flex flex-col items-start gap-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-white/70">你好，我是</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            <span className="bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-amber-300 bg-clip-text text-transparent">
              罗俊
            </span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
            我专注于前端开发，喜欢用简洁的设计与细腻的交互把产品体验打磨到位。
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-black transition hover:bg-white/90"
            >
              查看项目
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-white transition hover:border-white/35 hover:bg-white/5"
            >
              联系方式
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-cyan-400/30 via-fuchsia-400/25 to-amber-400/25 blur-2xl" />
          <div className="relative flex size-28 items-center justify-center rounded-full border border-white/15 bg-white/5 text-lg font-semibold text-white/90 sm:size-32">
            头像
          </div>
        </div>
      </div>
    </section>
  )
}

