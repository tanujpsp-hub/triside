import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useRouter } from '../context/RouterContext';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumb?: { label: string; to?: string }[];
  action?: React.ReactNode;
}

export function PageHeader({ eyebrow, title, subtitle, breadcrumb, action }: PageHeaderProps) {
  const { navigate } = useRouter();

  return (
    <section className="bg-slate-50/80 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-xs text-slate-500 mb-4">
            {breadcrumb.map((item, idx) => (
              <span key={item.label} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-400" />}
                {item.to ? (
                  <button
                    type="button"
                    onClick={() => navigate(item.to!)}
                    className="hover:text-teal-700 transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ) : (
                  <span className="text-navy-900 font-medium">{item.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-teal-700 mb-2.5">{eyebrow}</p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-navy-900 leading-[1.14]">
              {title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      </div>
    </section>
  );
}
