export type SkillLevel = 'Ahli' | 'Mahir' | 'Menengah' | 'Sedang dipelajari'

export type Skill = {
  label: string
  level: SkillLevel
}

export const technologies: Skill[] = [
  { label: 'React / Next.js', level: 'Mahir' },
  { label: 'TypeScript', level: 'Mahir' },
  { label: 'CSS / Tailwind / Bootstrap', level: 'Mahir' },
  { label: 'Node.js', level: 'Menengah' },
  { label: 'NestJS', level: 'Menengah' },
  { label: 'Python', level: 'Menengah' },
  { label: 'Pandas', level: 'Menengah' },
  { label: 'NumPy', level: 'Menengah' },
  { label: 'LLM AI Engineering', level: 'Sedang dipelajari' },
  { label: 'Flutter', level: 'Sedang dipelajari' },
  { label: 'Framer Motion', level: 'Menengah' },
  { label: 'Laravel', level: 'Menengah' },
  { label: 'Git & Version Control', level: 'Mahir' },
]

export const engineeringDesign: Skill[] = [
  { label: 'UI / UX Design', level: 'Menengah' },
  { label: 'REST API', level: 'Mahir' },
  { label: 'Database Design', level: 'Menengah' },
  { label: 'Problem Solving', level: 'Mahir' },
]
