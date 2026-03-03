/**
 * 技能数据：按 TECH_DESIGN 要求存储在 TS 文件中，便于后续维护。
 */
export type Skill = {
  name: string
  note?: string
}

export const skills: Skill[] = [
  { name: 'React', note: 'Hooks / 组件化' },
  { name: 'TypeScript', note: '类型建模' },
  { name: 'Tailwind CSS', note: '快速构建 UI' },
  { name: 'Vite', note: '工程化' },
]

