import React from 'react';
import { FRUIT_EMOJIS } from '../constants';
import { SearchX } from 'lucide-react';

interface FruitListProps {
  fruits: string[];
}

export const FruitList: React.FC<FruitListProps> = ({ fruits }) => {
  if (fruits.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-slate-400 animate-fade-in py-12">
        <SearchX size={48} className="mb-4 opacity-50" />
        <p className="text-lg font-medium">No fruits found</p>
        <p className="text-sm">Try resetting the filter</p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {fruits.map((fruit, index) => (
        <li 
          key={`${fruit}-${index}`}
          className="group flex items-center p-3 bg-white border border-slate-200 rounded-xl hover:border-indigo-300 hover:shadow-md hover:bg-indigo-50/30 transition-all duration-300 cursor-default animate-fade-in-up"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <span className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-slate-100 rounded-full text-xl group-hover:scale-110 transition-transform duration-300">
            {FRUIT_EMOJIS[fruit] || "🥝"}
          </span>
          <span className="ml-4 font-semibold text-slate-700 group-hover:text-indigo-700 transition-colors">
            {fruit}
          </span>
        </li>
      ))}
    </ul>
  );
};