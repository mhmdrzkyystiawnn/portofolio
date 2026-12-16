import { getAllProjects } from '@/lib/data'
import ProjectsListClient from './ProjectsListClient'

export const metadata = {
  title: 'Projects',
  description: 'The things I have built — from serious work to playful experiments.',
}

export default async function ProjectsPage() {
  const projects = await getAllProjects()
  return <ProjectsListClient projects={projects} />
}
