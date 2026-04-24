import { Athlete } from "@/data/athletes";
import Link from "next/link";

export default function AthleteCard({ athlete }: { athlete: Athlete }) {
  return (
    <div className="group block">
      <div className="border border-gray-200 bg-white hover:border-gray-900 transition-all duration-200">
        <div className="overflow-hidden bg-gray-100 aspect-[4/5]">
          <img
            src={athlete.image}
            alt={athlete.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div className="p-4 border-t border-gray-200">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-gray-900 text-base leading-tight">{athlete.name}</h3>
              <p className="text-sm text-gray-500 mt-0.5">{athlete.position}</p>
              <p className="text-sm text-gray-500 mt-2">{athlete.keyStat}</p>
            </div>
            <span className="text-xs font-mono text-gray-400 whitespace-nowrap flex-shrink-0">
              '{String(athlete.graduationYear).slice(2)}
            </span>
          </div>

          <Link
            href={`/athletes/${athlete.id}`}
            className="mt-3 inline-flex items-center justify-center border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:border-gray-900 hover:text-gray-900 transition-colors"
          >
            View Profile
          </Link>
        </div>
      </div>
    </div>
  );
}
