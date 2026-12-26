import { Code } from 'lucide-react'
import {
  SiBootstrap, SiCplusplus, SiCss, SiFigma, SiGit, SiGithub, SiHtml5, SiJavascript,
  SiLaravel, SiMysql, SiNodedotjs, SiOpenjdk, SiPhp, SiPostman, SiPython, SiReact,
  SiSharp, SiTailwindcss, SiTypescript, SiVercel, SiVite,
} from 'react-icons/si'

const logos = {
  html: [SiHtml5, '#E34F26'],
  html5: [SiHtml5, '#E34F26'],
  css: [SiCss, '#8B5CF6'],
  css3: [SiCss, '#8B5CF6'],
  javascript: [SiJavascript, '#F7DF1E'],
  typescript: [SiTypescript, '#3178C6'],
  php: [SiPhp, '#8993BE'],
  python: [SiPython, '#5A9FD4'],
  java: [SiOpenjdk, '#F89820'],
  'c++': [SiCplusplus, '#659AD2'],
  'c#': [SiSharp, '#A179DC'],
  react: [SiReact, '#61DAFB'],
  reactjs: [SiReact, '#61DAFB'],
  laravel: [SiLaravel, '#FF2D20'],
  tailwind: [SiTailwindcss, '#06B6D4'],
  tailwindcss: [SiTailwindcss, '#06B6D4'],
  bootstrap: [SiBootstrap, '#A06EE1'],
  vite: [SiVite, '#A78BFA'],
  nodejs: [SiNodedotjs, '#5FA04E'],
  mysql: [SiMysql, '#5D9BC9'],
  git: [SiGit, '#F05032'],
  github: [SiGithub, '#FFFFFF'],
  vercel: [SiVercel, '#FFFFFF'],
  postman: [SiPostman, '#FF6C37'],
  figma: [SiFigma, '#F24E1E'],
}

export default function getSkillLogo(name) {
  const key = name.toLowerCase().replace(/[\s.-]/g, '')
  const [Icon, color] = logos[key] ?? [Code, '#3B82F6']
  return { Icon, color }
}