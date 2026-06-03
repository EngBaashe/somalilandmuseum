import Link from 'next/link';

interface SectionCardProps {
  title: string;
  description: string;
  href: string;
  icon?: React.ReactNode;
}

export default function SectionCard({ title, description, href, icon }: SectionCardProps) {
  return (
    <Link
      href={href}
      className="block group bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-all hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-[var(--color-green)]"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-xl font-serif font-bold text-gray-900 mb-2 group-hover:text-[var(--color-deep-green)] transition-colors">
            {title}
          </h3>
          <p className="text-gray-600 text-sm mb-4 leading-relaxed">{description}</p>
          <span className="inline-flex items-center text-sm font-medium text-[var(--color-green)] group-hover:text-[var(--color-deep-green)] transition-colors">
            Manage →
            <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
          </span>
        </div>
        {icon && (
          <div className="ml-4 text-2xl text-gray-400 group-hover:text-[var(--color-gold)] transition-colors">
            {icon}
          </div>
        )}
      </div>
    </Link>
  );
}