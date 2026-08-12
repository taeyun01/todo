"use client";

import { SortOption } from "@/lib/types";

interface Props {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

const sortOptions: { label: string; value: SortOption }[] = [
  { label: "기본순", value: "none" },
  { label: "마감일순", value: "dueDate" },
  { label: "우선순위순", value: "priority" },
];

export default function SortBar({ value, onChange }: Props) {
  return (
    <div className="px-4 pb-2">
      <select
        className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm text-gray-600 outline-none transition-all duration-200 focus:border-[#D97757] focus:bg-white focus:ring-2 focus:ring-[#D97757]/20"
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
      >
        {sortOptions.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
