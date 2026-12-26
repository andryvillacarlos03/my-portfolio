import { Link } from 'react-router-dom'
import Button from '../components/common/Button'

const stack = ['Laravel', 'React', 'Tailwind CSS', 'MySQL']

// Runs once on load, and only for visitors who have not asked for reduced motion.
const animations = `
@media (prefers-reduced-motion: no-preference) {
  .hero-rise { animation: hero-rise 0.6s cubic-bezier(0.22, 1, 0.36, 1) both; }
  .hero-photo { animation: hero-photo 1s ease-out 0.15s both; }
}
@keyframes hero-rise {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes hero-photo {
  from { opacity: 0; transform: translateX(24px); }
  to { opacity: 1; transform: translateX(0); }
}
`

// Staggers each element by the given number of milliseconds.
const delay = (ms) => ({ animationDelay: `${ms}ms` })

export default function Hero({ profile }) {
  return (
    <section className="grid w-full items-end overflow-hidden lg:grid-cols-[45%_55%]">
      <style>{animations}</style>

      <div className="self-center px-5 py-10 sm:px-10 lg:px-16 2xl:px-24">
        <p className="hero-rise inline-flex items-center gap-3 rounded-full border border-[#1D2E55] bg-[#0B1630] px-5 py-1.5 text-xs font-bold uppercase text-[#A9B6D3]">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-60 motion-safe:animate-ping" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-[#10B981]" />
          </span>
          {profile.role}
        </p>
        <h1 className="hero-rise mt-5 text-[clamp(2.4rem,5.2vw,5rem)] font-extrabold leading-[1.08] tracking-tight text-white" style={delay(100)}>
          {profile.headline} <span className="block text-[#3B82F6]">{profile.highlight}</span>
        </h1>
        <p className="hero-rise mt-4 max-w-lg text-lg text-[#A9B6D3]" style={delay(200)}>
          {profile.short_intro}
        </p>
        <div className="hero-rise mt-7 flex flex-wrap gap-4" style={delay(300)}>
          <Button as={Link} to="/#projects">View Projects →</Button>
          <Button as={Link} to="/#contact" variant="secondary">Contact Me</Button>
        </div>
        <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white">
          {stack.map((name, i) => (
            <li key={name} className="hero-rise" style={delay(400 + i * 80)}>
              {name}
            </li>
          ))}
        </ul>
      </div>

      <img
        src={profile.image_url}
        alt="Portrait of Andry in a black hoodie"
        className="hero-photo w-full [mask-image:linear-gradient(90deg,transparent,#000_14%)]"
      />
    </section>
  )
}