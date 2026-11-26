import React from 'react';
import { Category, CategoryId } from '../types';
import { 
  LayoutGrid, 
  Sparkles, 
  Code2, 
  Briefcase, 
  Languages, 
  Atom, 
  Folder 
} from 'lucide-react';

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
}) => {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-4 h-4" />;
      case 'Code2':
        return <Code2 className="w-4 h-4" />;
      case 'Briefcase':
        return <Briefcase className="w-4 h-4" />;
      case 'Languages':
        return <Languages className="w-4 h-4" />;
      case 'Atom':
        return <Atom className="w-4 h-4" />;
      default:
        return <LayoutGrid className="w-4 h-4" />;
    }
  };

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-3 pt-1 no-scrollbar mb-6">
      {categories.map((cat) => {
        const isSelected = selectedCategory === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`flex items-center gap-2 px-4 py-2 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap transition-colors border shrink-0 ${
              isSelected
                ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                : 'bg-white text-[#4A4744] border-[#E5E2DE] hover:border-[#1A1A1A] hover:text-[#1A1A1A]'
            }`}
          >
            {getCategoryIcon(cat.iconName)}
            <span>{cat.name}</span>
            <span
              className={`text-[9px] px-1.5 py-0.2 font-bold ${
                isSelected ? 'bg-white/20 text-white' : 'bg-[#F8F6F3] text-[#A19D97]'
              }`}
            >
              {cat.count}
            </span>
          </button>
        );
      })}
    </div>
  );
};
