import { Project } from '@/types'

export const projects: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce platform built with Next.js, TypeScript, and Stripe integration. Features include user authentication, product management, shopping cart, and payment processing.',
    image: '/images/project-1.svg',
    technologies: ['Next.js', 'TypeScript', 'Stripe', 'Tailwind CSS', 'Prisma'],
    githubUrl: 'https://github.com/mushfiqur-rahman/ecommerce-platform',
    liveUrl: 'https://ecommerce-demo.vercel.app',
    featured: true
  },
  {
    id: '2',
    title: 'Task Management App',
    description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.',
    image: '/images/project-2.svg',
    technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Material-UI'],
    githubUrl: 'https://github.com/mushfiqur-rahman/task-manager',
    liveUrl: 'https://taskmanager-demo.vercel.app',
    featured: true
  },
  {
    id: '3',
    title: 'Weather Dashboard',
    description: 'A responsive weather dashboard with location-based forecasts, interactive maps, and detailed weather analytics.',
    image: '/images/project-3.svg',
    technologies: ['Vue.js', 'Chart.js', 'OpenWeather API', 'PWA'],
    githubUrl: 'https://github.com/mushfiqur-rahman/weather-dashboard',
    liveUrl: 'https://weather-demo.vercel.app',
    featured: false
  },
  {
    id: '4',
    title: 'Blog CMS',
    description: 'A headless CMS for blogging with markdown support, SEO optimization, and content management features.',
    image: '/images/project-4.svg',
    technologies: ['Next.js', 'MDX', 'Sanity', 'Vercel'],
    githubUrl: 'https://github.com/mushfiqur-rahman/blog-cms',
    liveUrl: 'https://blog-cms-demo.vercel.app',
    featured: false
  }
]
