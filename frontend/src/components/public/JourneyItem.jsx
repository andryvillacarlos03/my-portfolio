import { formatDate } from '../../utils/formatDate'

export default function JourneyItem({ entry }) {
  const { title, organization, description, start_date, end_date } = entry
  const dates = [formatDate(start_date), formatDate(end_date)].filter(Boolean).join(' to ')

  return (
    <li className="border-l-2 border-[#1D2E55] pb-8 pl-5 last:pb-0">
      {dates && <p className="text-sm text-[#A9B6D3]">{dates}</p>}
      <h3 className="font-semibold text-[#FFFFFF]">{title}</h3>
      {organization && <p className="text-sm text-[#FFFFFF]">{organization}</p>}
      {description && <p className="mt-2 text-sm text-[#A9B6D3]">{description}</p>}
    </li>
  )
}