import ContactForm from '../components/public/ContactForm'
import { sendMessage } from '../services/contactService'
import useReveal from '../hooks/useReveal'

export default function Contact() {
  const [sectionRef, reveal] = useReveal()

  return (
    <section ref={sectionRef} id="contact" className="w-full border-t border-[#1D2E55] bg-[#050C20] px-5 py-16 sm:px-10 lg:px-16 lg:py-24 2xl:px-24">
      <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <header className={reveal}>
          <p className="text-sm font-bold uppercase text-[#3B82F6]">Get in touch</p>
          <h2 className="text-3xl font-extrabold text-white">Contact</h2>
          <span aria-hidden="true" className="mt-4 block h-1 w-12 rounded-full bg-[#3B82F6]" />
          <p className="mt-5 max-w-sm text-lg text-[#A9B6D3]">
            Send me a message about a project or opportunity.
          </p>
        </header>

        <div className={`w-full max-w-2xl rounded-2xl border border-[#1D2E55] bg-[#0B1630] p-5 sm:p-8 ${reveal}`} style={{ transitionDelay: '150ms' }}>
          <ContactForm onSubmit={sendMessage} />
          <p className="mt-4 text-sm text-[#A9B6D3]">
            Your details are only used to reply to your message.
          </p>
        </div>
      </div>
    </section>
  )
}