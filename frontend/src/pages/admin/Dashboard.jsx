const stats = [
  { label: 'Published projects', value: 3 },
  { label: 'Skills', value: 4 },
  { label: 'Unread messages', value: 0 },
];

export default function Dashboard() {
  return (
    <div>
      <h2 className="text-2xl font-extrabold">Welcome back.</h2>
      <p className="mt-1 text-sm text-[#94A3C3]">Sample data for testing. These numbers are not real yet.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-[#1E2A4A] bg-[#081028] p-5">
            <p className="text-sm text-[#94A3C3]">{stat.label}</p>
            <p className="mt-2 text-3xl font-extrabold">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}