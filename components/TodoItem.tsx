"use client";

import { Priority, Todo } from "@/lib/types";
import { formatDate, PRIORITY_LABELS } from "@/lib/utils";
import Checkbox from "./Checkbox";

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const PRIORITY_STYLES: Record<Priority, string> = {
  high: "bg-red-50 text-red-600",
  medium: "bg-orange-50 text-[#D97757]",
  low: "bg-gray-100 text-gray-500",
};

export default function TodoItem({ todo, onToggle, onDelete }: Props) {
  return (
    <li className="flex items-center gap-3 border-b border-gray-100 px-4 py-3 transition-colors duration-200 hover:bg-orange-50/40">
      <Checkbox checked={todo.completed} onChange={() => onToggle(todo.id)} />
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <p
            className={`transition-colors duration-200 ${
              todo.completed ? "text-gray-400 line-through" : "text-gray-800"
            }`}
          >
            {todo.text}
          </p>
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${PRIORITY_STYLES[todo.priority]}`}
          >
            {PRIORITY_LABELS[todo.priority]}
          </span>
        </div>
        <span className="text-xs text-gray-400">
          {formatDate(todo.createdAt)}
          {todo.dueDate && ` · 마감 ${formatDate(todo.dueDate)}`}
        </span>
      </div>
      <button
        onClick={() => onDelete(todo.id)}
        className="rounded-md px-2 py-1 text-sm text-gray-400 transition-colors duration-200 hover:bg-red-50 hover:text-red-500"
      >
        삭제
      </button>
    </li>
  );
}
