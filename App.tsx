import React, { useState, useCallback } from 'react';
import { INITIAL_FRUITS } from './constants';
import { FruitList } from './components/FruitList';
import { Button } from './components/Button';
import { RefreshCcw, Filter } from 'lucide-react';

export default function App() {
  // State for the displayed list of fruits
  const [currentFruits, setCurrentFruits] = useState<string[]>(INITIAL_FRUITS);
  const [isFiltered, setIsFiltered] = useState(false);

  // Handler to filter fruits starting with "A"
  const handleFilter = useCallback(() => {
    const filtered = INITIAL_FRUITS.filter((fruit) => fruit.startsWith('A'));
    setCurrentFruits(filtered);
    setIsFiltered(true);
  }, []);

  // Handler to reset the list
  const handleReset = useCallback(() => {
    setCurrentFruits(INITIAL_FRUITS);
    setIsFiltered(false);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
        
        {/* Header */}
        <div className="bg-indigo-600 p-6 text-center">
          <h2 className="text-2xl font-bold text-white tracking-tight">
            My Favorite Fruits
          </h2>
          <p className="text-indigo-200 text-sm mt-1">
            Select your healthy choice
          </p>
        </div>

        {/* Controls */}
        <div className="p-6 pb-2 flex gap-3 justify-center border-b border-slate-100 bg-slate-50/50">
          <Button 
            onClick={handleFilter} 
            disabled={isFiltered}
            variant="primary"
            icon={<Filter size={16} />}
          >
            Filter "A" Fruits
          </Button>
          
          <Button 
            onClick={handleReset} 
            disabled={!isFiltered}
            variant="secondary"
            icon={<RefreshCcw size={16} />}
          >
            Reset
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 min-h-[300px]">
          <FruitList fruits={currentFruits} />
        </div>

        {/* Footer */}
        <div className="bg-slate-50 p-3 text-center text-xs text-slate-400 border-t border-slate-100">
          Showing {currentFruits.length} {currentFruits.length === 1 ? 'item' : 'items'}
        </div>

      </div>
    </div>
  );
}