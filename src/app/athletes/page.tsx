"use client";

import { useState } from "react";
import { athletes, positions } from "@/data/athletes";
import FilterBar from "@/components/FilterBar";
import PositionSection from "@/components/PositionSection";

export default function AthletesPage() {
  const [search, setSearch] = useState("");
  const [selectedPosition, setSelectedPosition] = useState("");

  const POSITION_GROUPS: Array<{ code: string; title: string; aliases: string[] }> = [
    { code: "QB", title: "Quarterbacks", aliases: ["Quarterback", "QB"] },
    { code: "RB", title: "Running Backs", aliases: ["Running Back", "RB"] },
    { code: "WR", title: "Wide Receivers", aliases: ["Wide Receiver", "WR"] },
    { code: "LB", title: "Linebackers", aliases: ["Linebacker", "LB"] },
    { code: "DB", title: "Defensive Backs", aliases: ["Cornerback", "Safety", "DB"] },
    { code: "OL", title: "Offensive Line", aliases: ["Offensive Line", "OL"] },
    { code: "DL", title: "Defensive Line", aliases: ["Defensive Line", "DL"] },
  ];

  const positionToCode = (position: string) => {
    const group = POSITION_GROUPS.find((g) => g.aliases.includes(position));
    return group?.code ?? position;
  };

  const filtered = athletes.filter((a) => {
    const matchSearch =
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.school.toLowerCase().includes(search.toLowerCase());
    const athleteCode = a.positionCode ?? positionToCode(a.position);
    const selectedCode = selectedPosition ? positionToCode(selectedPosition) : "";
    const matchPos = !selectedPosition || a.position === selectedPosition || athleteCode === selectedCode;
    return matchSearch && matchPos;
  });

  const groupedAthletes = POSITION_GROUPS.map((group) => ({
    ...group,
    athletes: filtered.filter((a) => (a.positionCode ?? positionToCode(a.position)) === group.code),
  }));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Page header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-xs text-gray-400 font-mono uppercase tracking-widest mb-2">
          <span>Athletes</span>
          <span>—</span>
          <span>{athletes.length} profiles</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Prototype Athlete Index</h1>
        <p className="text-gray-500 mt-1 text-sm">Top Football Prospects</p>
      </div>

      {/* Filters */}
      <div className="mb-6">
        <FilterBar
          positions={positions}
          selectedPosition={selectedPosition}
          onPositionChange={setSelectedPosition}
          searchValue={search}
          onSearchChange={setSearch}
        />
      </div>

      {/* Results count */}
      {(search || selectedPosition) && (
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            {filtered.length} result{filtered.length !== 1 ? "s" : ""}
            {selectedPosition ? ` · ${selectedPosition}` : ""}
          </p>
          <button
            onClick={() => { setSearch(""); setSelectedPosition(""); }}
            className="text-xs text-gray-400 hover:text-gray-900 underline"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* Position groups */}
      {filtered.length > 0 ? (
        <div className="space-y-8">
          {groupedAthletes.map((group) => (
            <PositionSection
              key={group.code}
              title={group.title}
              code={group.code}
              athletes={group.athletes}
            />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center border border-dashed border-gray-200">
          <p className="text-gray-400 text-sm">No athletes found</p>
          <button
            onClick={() => { setSearch(""); setSelectedPosition(""); }}
            className="mt-3 text-xs text-gray-500 hover:text-gray-900 underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
