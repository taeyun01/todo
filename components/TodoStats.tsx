import { Todo } from "@/lib/types";
import { countRemaining } from "@/lib/utils";

interface Props {
  todos: Todo[];
}

export default function TodoStats({ todos }: Props) {
  const total = todos.length;
  const remaining = countRemaining(todos);
  const completed = total - remaining;

  return (
    <section className="border-b border-gray-200 p-4">
      <div className="grid grid-cols-3 gap-2 text-center">
        <div>
          <p className="text-lg font-bold text-gray-900">{total}</p>
          <p className="text-xs text-gray-500">전체</p>
        </div>
        <div>
          <p className="text-lg font-bold text-[#D97757]">{remaining}</p>
          <p className="text-xs text-gray-500">남은 할일</p>
        </div>
        <div>
          <p className="text-lg font-bold text-gray-900">{completed}</p>
          <p className="text-xs text-gray-500">완료</p>
        </div>
      </div>
    </section>
  );
}
