/**
 * 页脚：轻量信息区。
 */
export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="mt-10 border-t border-white/10">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-8 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
        <div>© {year} 你的名字</div>
        <div className="flex gap-4">
          <a
            className="text-white/60 hover:text-white"
            href="#top"
            aria-label="回到顶部"
          >
            Back to top
          </a>
          <a
            className="text-white/60 hover:text-white"
            href="https://github.com/yourname"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}

