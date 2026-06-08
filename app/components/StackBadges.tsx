interface StackBadgesProps {
  items: string[];
}

export function StackBadges({ items }: StackBadgesProps) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="text-sm px-3 py-1 rounded-full bg-gray-800 text-gray-300 border border-gray-700 font-mono"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
