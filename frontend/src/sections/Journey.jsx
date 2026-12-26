import SectionHeading from '../components/common/SectionHeading'
import JourneyItem from '../components/public/JourneyItem'

export default function Journey({ entries }) {
  if (entries.length === 0) return null

  return (
    <section id="journey" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading title="Journey" />
      <ol className="max-w-2xl">
        {entries.map((entry) => (
          <JourneyItem key={entry.id} entry={entry} />
        ))}
      </ol>
    </section>
  )
}