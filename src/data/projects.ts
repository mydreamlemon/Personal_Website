/**
 * 项目数据：按 TECH_DESIGN 要求存储在 TS 文件中。
 * `imageUrl` 作为可选字段，后续可替换为真实截图并配合懒加载。
 */
export type Project = {
  name: string
  description: string
  techStack: string[]
  linkUrl: string
  imageUrl?: string
}

export const projects: Project[] = [
  {
    name: '项目 A',
    description: '一句话概括你做了什么，以及它带来的价值。',
    techStack: ['React', 'TypeScript', 'Tailwind'],
    linkUrl: 'https://example.com',
  },
  {
    name: '项目 B',
    description: '可以写你负责的模块、难点与结果。',
    techStack: ['Vite', '组件化', '性能优化'],
    linkUrl: 'https://example.com',
  },
]

