interface StatCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  trend?: { value: number; isPositive: boolean };
}

export default function StatCard({ title, value, icon, trend }: StatCardProps) {
  return (
    <div className="group bg-white rounded-xl shadow-sm p-6 border-l-4 border-[var(--color-gold)] hover:shadow-md transition-all hover:-translate-y-0.5 focus-within:ring-2 focus-within:ring-[var(--color-green)]">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
          {trend && (
            <p className={`text-xs font-medium mt-1 ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}% from last month
            </p>
          )}
        </div>
        {icon && (
          <div className="text-3xl text-gray-400 group-hover:text-[var(--color-gold)] transition-colors">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}