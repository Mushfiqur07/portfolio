import { Experience } from '@/types'

export const experiences: Experience[] = [
  {
    id: '1',
    company: 'Freelance Projects',
    position: 'Full Stack Developer',
    duration: '2022 - Present',
    description: 'Working on various freelance projects, building web applications for clients using modern technologies. Focus on creating scalable and maintainable solutions.',
    technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB'],
    current: true
  },
  {
    id: '2',
    company: 'Daffodil International University',
    position: 'Computer Science Student',
    duration: '2021 - Present',
    description: 'Pursuing Bachelor of Science in Computer Science, learning fundamental concepts of programming, algorithms, data structures, and software engineering.',
    technologies: ['C++', 'Java', 'Python', 'Data Structures', 'Algorithms'],
    current: true
  },
  {
    id: '3',
    company: 'Personal Projects',
    position: 'Self-Taught Developer',
    duration: '2021 - 2022',
    description: 'Self-directed learning in web development, building personal projects to understand modern web technologies and best practices.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Git'],
    current: false
  }
]
