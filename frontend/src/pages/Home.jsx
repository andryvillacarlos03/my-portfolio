import Hero from '../sections/Hero'
import FeaturedProjects from '../sections/FeaturedProjects'
import About from '../sections/About'
import Skills from '../sections/Skills'
import Contact from '../sections/Contact'
import { profile, projects, skills } from '../data/sample'

export default function Home() {
  return (
    <>
      <Hero profile={profile} />
      <FeaturedProjects projects={projects} />
      <About profile={profile} />
      <Skills skills={skills} />
      <button>Display Name</button>
      <Contact />
    </>
  )
}