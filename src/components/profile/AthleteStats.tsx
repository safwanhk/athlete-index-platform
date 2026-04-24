type AthleteStatsProps = {
  stats: {
    height: string;
    weight: string;
    forty: string;
    gpa?: string;
  };
};

export default function AthleteStats({ stats }: AthleteStatsProps) {
  const rows = [
    { label: "Height", value: stats.height },
    { label: "Weight", value: stats.weight },
    { label: "40-yard dash", value: stats.forty },
    { label: "GPA", value: stats.gpa ?? "N/A" },
  ];

  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold text-gray-900">Athlete Information</h2>
      <div className="border border-gray-200 bg-white p-4">
        <div className="grid grid-cols-2 gap-4">
          {rows.map((row) => (
            <div key={row.label}>
              <p className="text-xs text-gray-400 uppercase tracking-wide">{row.label}</p>
              <p className="text-sm text-gray-900 mt-1">{row.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
