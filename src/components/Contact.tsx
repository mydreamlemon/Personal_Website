/**
 * 联系方式：邮箱、GitHub、社交媒体链接（PRD：联系方式）。
 */
export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-14">
      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/0 p-6 sm:p-8">
        <h2 className="text-xl font-semibold tracking-tight">联系方式</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75">
          欢迎交流合作。你可以通过以下方式联系我：
        </p>

        <div className="mt-6 flex flex-col gap-3 text-sm">
          <a
            href="mailto:your@email.com"
            className="w-fit text-white/85 underline decoration-white/20 underline-offset-4 transition hover:text-white hover:decoration-white/40"
          >
            your@email.com
          </a>
          <a
            href="https://github.com/yourname"
            target="_blank"
            rel="noreferrer"
            className="w-fit text-white/85 underline decoration-white/20 underline-offset-4 transition hover:text-white hover:decoration-white/40"
          >
            GitHub：github.com/yourname
          </a>
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="w-fit text-white/85 underline decoration-white/20 underline-offset-4 transition hover:text-white hover:decoration-white/40"
          >
            LinkedIn（可选）
          </a>
        </div>
      </div>
    </section>
  )
}

