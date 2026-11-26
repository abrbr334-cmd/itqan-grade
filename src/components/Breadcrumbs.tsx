import React from 'react';
import { ChevronLeft, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
  active?: boolean;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  return (
    <nav className="flex items-center gap-1.5 text-xs text-[#A19D97] py-2 overflow-x-auto no-scrollbar font-medium">
      <button
        onClick={items[0]?.onClick}
        className="flex items-center gap-1 hover:text-[#1A1A1A] transition-colors shrink-0"
      >
        <Home className="w-3.5 h-3.5 text-[#1A1A1A]" />
        <span>الرئيسية</span>
      </button>

      {items.slice(1).map((item, idx) => (
        <React.Fragment key={idx}>
          <ChevronLeft className="w-3.5 h-3.5 shrink-0 text-[#D0CCC7]" />
          {item.onClick && !item.active ? (
            <button
              onClick={item.onClick}
              className="hover:text-[#1A1A1A] transition-colors truncate max-w-[160px] sm:max-w-[200px]"
            >
              {item.label}
            </button>
          ) : (
            <span
              className={`truncate max-w-[180px] sm:max-w-[220px] ${
                item.active ? 'text-[#1A1A1A] font-bold' : ''
              }`}
            >
              {item.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};
