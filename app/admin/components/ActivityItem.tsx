import { FiClock } from 'react-icons/fi';

interface ActivityItemProps {
  title: string;
  timestamp: string;
  type: 'green' | 'red' | 'gold';
}

export default function ActivityItem({ title, timestamp, type }: ActivityItemProps) {
  const dotColors = {
    green: 'bg-[var(--color-green)]',
    red: 'bg-[var(--color-red)]',
    gold: 'bg-[var(--color-gold)]',
  }[type];

  return (
    <div className="group flex items-start gap-3 py-2 hover:bg-gray-50 rounded-lg transition-colors px-2 -mx-2">
      <div className={`mt-1 w-2 h-2 rounded-full ${dotColors} ring-2 ring-offset-1 ring-gray-200`} />
      <div className="flex-1">
        <p className="font-medium text-gray-800 group-hover:text-gray-900 transition-colors">
          {title}
        </p>
        <div className="flex items-center gap-1 mt-0.5 text-xs text-gray-400">
          <FiClock size={12} />
          <span>{timestamp}</span>
        </div>
      </div>
    </div>
  );
}