import { AppWindow, Bot, BrainCircuit, Cloud, CloudCog, Coffee, CreditCard, Database, FileSearch, LayoutTemplate, Plug, Puzzle, Server, ServerCog, ShoppingCart, Smartphone, Waypoints, Workflow, type LucideIcon } from 'lucide-react'
import type { TechLogoId } from './techLogos'

/** `icon` is either a brand logo id from techLogos.ts or a Lucide icon when no brand logo applies. */
export interface Technology { name: string; icon: TechLogoId | LucideIcon }
export interface TechGroup {
  id: string
  shortName: string
  title: string
  text: string
  icon: LucideIcon
  /** Related service: id from services.ts and the link text. */
  service: { id: string; label: string }
  items: Technology[]
}

/** Technologies page content. List only what the team actually works with. */
export const techGroups: TechGroup[] = [
  {
    id: 'frontend', shortName: 'Frontend', title: 'Frontend Development', icon: AppWindow,
    text: 'Fast, accessible interfaces that look right on every screen.',
    service: { id: 'web', label: 'Website design and development' },
    items: [
      { name: 'HTML', icon: 'html' }, { name: 'CSS', icon: 'css' }, { name: 'JavaScript', icon: 'javascript' }, { name: 'TypeScript', icon: 'typescript' },
      { name: 'React', icon: 'react' }, { name: 'Next.js', icon: 'nextjs' }, { name: 'Angular', icon: 'angular' }, { name: 'Tailwind CSS', icon: 'tailwind' },
    ],
  },
  {
    id: 'backend', shortName: 'Backend', title: 'Backend & Desktop', icon: Server,
    text: 'The business logic, services and desktop software behind your operations.',
    service: { id: 'web', label: 'Website design and development' },
    items: [
      { name: 'PHP', icon: 'php' }, { name: 'Laravel', icon: 'laravel' }, { name: 'CodeIgniter', icon: 'codeigniter' }, { name: 'Python', icon: 'python' },
      { name: 'Django', icon: 'django' }, { name: 'FastAPI', icon: 'fastapi' }, { name: 'Java', icon: Coffee }, { name: 'Spring Boot', icon: 'springboot' },
      { name: 'Node.js', icon: 'nodejs' }, { name: '.NET', icon: 'dotnet' },
    ],
  },
  {
    id: 'mobile', shortName: 'Mobile', title: 'Mobile Applications', icon: Smartphone,
    text: 'Native apps for iOS and Android, or one shared codebase for both.',
    service: { id: 'mobile', label: 'Mobile application development' },
    items: [
      { name: 'iOS', icon: 'ios' }, { name: 'Swift & SwiftUI', icon: 'swift' }, { name: 'Android', icon: 'android' },
      { name: 'Kotlin', icon: 'kotlin' }, { name: 'React Native', icon: 'react' }, { name: 'Flutter', icon: 'flutter' },
    ],
  },
  {
    id: 'ai', shortName: 'AI & Automation', title: 'AI & Automation', icon: BrainCircuit,
    text: 'Applied AI that answers questions, handles documents and removes repetitive work.',
    service: { id: 'ai', label: 'Artificial intelligence and generative AI' },
    items: [
      { name: 'LLM Integration', icon: BrainCircuit }, { name: 'LangChain', icon: 'langchain' }, { name: 'Retrieval (RAG)', icon: FileSearch },
      { name: 'AI Chatbots', icon: Bot }, { name: 'Workflow Automation', icon: Workflow },
    ],
  },
  {
    id: 'cms', shortName: 'CMS', title: 'CMS & E-commerce', icon: LayoutTemplate,
    text: 'Websites and online stores your own team can update day to day.',
    service: { id: 'web', label: 'Website design and development' },
    items: [
      { name: 'WordPress', icon: 'wordpress' }, { name: 'Drupal', icon: 'drupal' }, { name: 'Joomla', icon: 'joomla' }, { name: 'Magento', icon: ShoppingCart }, { name: 'Shopify', icon: 'shopify' },
    ],
  },
  {
    id: 'databases', shortName: 'Databases', title: 'Databases', icon: Database,
    text: 'Dependable storage, structured around how your business uses its data.',
    service: { id: 'web', label: 'Website design and development' },
    items: [
      { name: 'MySQL', icon: 'mysql' }, { name: 'PostgreSQL', icon: 'postgresql' }, { name: 'MongoDB', icon: 'mongodb' }, { name: 'Firebase', icon: 'firebase' },
    ],
  },
  {
    id: 'cloud', shortName: 'Cloud & DevOps', title: 'Cloud & DevOps', icon: CloudCog,
    text: 'Hosting and release processes that keep your software available and easy to update.',
    service: { id: 'web', label: 'Website design and development' },
    items: [{ name: 'AWS', icon: Cloud }, { name: 'Microsoft Azure', icon: ServerCog }, { name: 'Docker', icon: 'docker' }],
  },
  {
    id: 'integrations', shortName: 'Integrations', title: 'Integrations', icon: Plug,
    text: 'Connections between your website, apps and the tools you already use.',
    service: { id: 'mobile', label: 'Mobile application development' },
    items: [
      { name: 'REST APIs', icon: Waypoints }, { name: 'Payment Gateways', icon: CreditCard }, { name: 'WhatsApp API', icon: 'whatsapp' },
      { name: 'Google Maps', icon: 'googlemaps' }, { name: 'Third-Party APIs', icon: Puzzle },
    ],
  },
]
