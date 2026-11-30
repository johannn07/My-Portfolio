// My tech stack, grouped. To add a technology: add { name, icon? } to a group
// (icons come from react-icons — https://react-icons.github.io/react-icons).
// Every name used in projects.ts must appear here; the tests check that.
import { FaAws } from 'react-icons/fa'
import { VscVscode } from 'react-icons/vsc'
import {
  SiAndroidstudio,
  SiC,
  SiClaude,
  SiCloudinary,
  SiCss,
  SiDeepseek,
  SiDjango,
  SiGit,
  SiGithub,
  SiGodotengine,
  SiGooglegemini,
  SiJavascript,
  SiKotlin,
  SiMysql,
  SiNeon,
  SiNestjs,
  SiNextdotjs,
  SiOpenjdk,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRender,
  SiSpringboot,
  SiSupabase,
  SiSvelte,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from 'react-icons/si'
import type { TechGroup } from './types'

export const techStack: TechGroup[] = [
  {
    group: 'Languages',
    items: [
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'Java', icon: SiOpenjdk },
      { name: 'C', icon: SiC },
      { name: 'Python', icon: SiPython },
      { name: 'Kotlin', icon: SiKotlin },
      { name: 'GDScript', icon: SiGodotengine },
      { name: 'HTML/CSS', icon: SiCss },
    ],
  },
  {
    group: 'Frameworks',
    items: [
      { name: 'React', icon: SiReact },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'SvelteKit', icon: SiSvelte },
      { name: 'NestJS', icon: SiNestjs },
      { name: 'Spring Boot', icon: SiSpringboot },
      { name: 'Django', icon: SiDjango },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
    ],
  },
  {
    group: 'Databases',
    items: [
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'MySQL', icon: SiMysql },
      { name: 'Supabase', icon: SiSupabase },
      { name: 'Neon', icon: SiNeon },
      { name: 'pgvector' },
    ],
  },
  {
    group: 'Cloud & Deployment',
    items: [
      { name: 'AWS', icon: FaAws },
      { name: 'Vercel', icon: SiVercel },
      { name: 'Render', icon: SiRender },
      { name: 'Cloudinary', icon: SiCloudinary },
      { name: 'SendGrid' },
    ],
  },
  {
    group: 'AI',
    items: [
      { name: 'Gemini', icon: SiGooglegemini },
      { name: 'ChatGPT' },
      { name: 'Claude', icon: SiClaude },
      { name: 'DeepSeek', icon: SiDeepseek },
      { name: 'Tesseract.js' },
    ],
  },
  {
    group: 'Tools',
    items: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'VS Code', icon: VscVscode },
      { name: 'Godot', icon: SiGodotengine },
      { name: 'Android Studio', icon: SiAndroidstudio },
    ],
  },
]
