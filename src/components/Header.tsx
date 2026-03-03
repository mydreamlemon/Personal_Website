import { useMemo } from 'react'

type NavItem = {
  label: string
  href: string
}

/**
 * 顶部导航：单页锚点跳转，配合 `scroll-behavior: smooth` 实现平滑滚动。
 */
export function Header() {
  const navItems = useMemo<NavItem[]>(
    () => [
      { label: '关于我', href: '#about' },
      { label: '项目', href: '#projects' },
      { label: '联系', href: '#contact' },
    ],
    [],
  )

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0a0a]/75 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <a
          href="#top"
          className="font-semibold tracking-tight text-white hover:text-white/90"
          aria-label="回到顶部"
        >
          <span className="bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-amber-300 bg-clip-text text-transparent">
            Portfolio
          </span>
        </a>

        <nav className="flex items-center gap-4 text-sm">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-white/80 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-black transition hover:bg-white/90"
          >
            联系我
          </a>
        </nav>
      </div>
    </header>
  )
}

