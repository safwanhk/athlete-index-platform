"use client";

type FilterBarProps = {
  positions: string[];
  selectedPosition: string;
  onPositionChange: (pos: string) => void;
  searchValue: string;
  onSearchChange: (val: string) => void;
};

export default function FilterBar({
  positions,
  selectedPosition,
  onPositionChange,
  searchValue,
  onSearchChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {/* Search */}
      <div className="relative flex-1">
        <svg
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="Search athletes..."
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 border border-gray-300 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 bg-white cursor-text"
        />
      </div>

      {/* Position filter */}
      <div className="relative">
        <select
          value={selectedPosition}
          onChange={(e) => onPositionChange(e.target.value)}
          className="appearance-none w-full sm:w-52 pl-3 pr-8 py-2.5 border border-gray-300 text-sm text-gray-700 bg-white focus:outline-none focus:border-gray-900 cursor-pointer"
        >
          <option value="">All Positions</option>
          {positions.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        <svg
          className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}
