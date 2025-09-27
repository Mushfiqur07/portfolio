import { 
  SiReact, 
  SiNextdotjs, 
  SiTypescript, 
  SiJavascript, 
  SiHtml5, 
  SiCss3, 
  SiTailwindcss, 
  SiSass,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiPostgresql,
  SiMongodb,
  SiFirebase,
  SiGit,
  SiDocker,
  SiAmazon,
  SiVercel,
  SiFigma,
  SiCoder
} from 'react-icons/si'

export interface SkillWithIcon {
  name: string
  icon: React.ComponentType<{ className?: string }>
  level: number
  category: 'frontend' | 'backend' | 'tools' | 'other'
}

export const skillsWithIcons: SkillWithIcon[] = [
  // Frontend
  { name: 'React', icon: SiReact, level: 95, category: 'frontend' },
  { name: 'Next.js', icon: SiNextdotjs, level: 90, category: 'frontend' },
  { name: 'TypeScript', icon: SiTypescript, level: 88, category: 'frontend' },
  { name: 'JavaScript', icon: SiJavascript, level: 92, category: 'frontend' },
  { name: 'HTML5', icon: SiHtml5, level: 95, category: 'frontend' },
  { name: 'CSS3', icon: SiCss3, level: 90, category: 'frontend' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, level: 88, category: 'frontend' },
  { name: 'Sass', icon: SiSass, level: 85, category: 'frontend' },
  
  // Backend
  { name: 'Node.js', icon: SiNodedotjs, level: 85, category: 'backend' },
  { name: 'Express', icon: SiExpress, level: 80, category: 'backend' },
  { name: 'Python', icon: SiPython, level: 75, category: 'backend' },
  { name: 'PostgreSQL', icon: SiPostgresql, level: 70, category: 'backend' },
  { name: 'MongoDB', icon: SiMongodb, level: 75, category: 'backend' },
  { name: 'Firebase', icon: SiFirebase, level: 80, category: 'backend' },
  
  // Tools
  { name: 'Git', icon: SiGit, level: 90, category: 'tools' },
  { name: 'Docker', icon: SiDocker, level: 70, category: 'tools' },
  { name: 'AWS', icon: SiAmazon, level: 65, category: 'tools' },
  { name: 'Vercel', icon: SiVercel, level: 85, category: 'tools' },
  { name: 'Figma', icon: SiFigma, level: 80, category: 'tools' },
  { name: 'VS Code', icon: SiCoder, level: 95, category: 'tools' },
]
