import AthleteCard from "@/components/AthleteCard";
import { Athlete } from "@/data/athletes";

type PositionSectionProps = {
  title: string;
  code: string;
  athletes: Athlete[];
};

export default function PositionSection({ title, code, athletes }: PositionSectionProps) {
  return (
    <section>
      <h2 className="text-lg font-semibold text-gray-900 mb-3">
        {title} ({code})
      </h2>
      {athletes.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {athletes.map((athlete) => (
            <AthleteCard key={athlete.id} athlete={athlete} />
          ))}
        </div>
      ) : (
        <div className="py-6 text-sm text-gray-400 border border-dashed border-gray-200 text-center">
          No athletes in this group yet
        </div>
      )}
    </section>
  );
}
