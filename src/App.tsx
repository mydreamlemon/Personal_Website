import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'

export default function App() {
  return (
    <div className="min-h-dvh bg-[#0a0a0a] text-white">
      {/* 页面骨架：Header + 单页 section（符合 PRD 的滚动站点形态） */}
      <Header />
      <main className="mx-auto max-w-5xl px-6">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
