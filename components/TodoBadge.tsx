interface Props {
  count: number;
}

export default function TodoBadge({ count }: Props) {
  return (
    <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-500">
      {count === 0 ? "완료" : count}
    </span>
  );
}
