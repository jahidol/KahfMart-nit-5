import { Search } from 'lucide-react';
import { Category } from '../../types';

interface FilterSidebarProps {
  categories: Category[];
  selectedCategory: Category;
  setSelectedCategory: (category: Category) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function FilterSidebar({
  categories,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery
}: FilterSidebarProps) {
  return (
    <div className="space-y-8 flex flex-col h-full bg-white border-r border-slate-200 p-6 shrink-0 lg:w-72 no-scrollbar">
      
      {/* Search Bar */}
      <div className="relative">
        <label htmlFor="sidebar-search" className="sr-only">Search</label>
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-slate-400" />
        </div>
        <input
          type="text"
          id="sidebar-search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all placeholder:text-slate-400"
          placeholder="Search products..."
        />
      </div>

      {/* Categories */}
      <section aria-labelledby="category-heading">
        <h3 id="category-heading" className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Categories</h3>
        <div className="flex flex-col gap-1.5">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                selectedCategory === category
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent hover:border-slate-100'
              }`}
            >
              {category === 'All' ? 'Explore All' : category}
            </button>
          ))}
        </div>
      </section>

      {/* Reset Link */}
      <button
        onClick={() => {
          setSelectedCategory('All');
          setSearchQuery('');
        }}
        className="mt-6 text-center w-full py-3 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-900 hover:bg-slate-50 border border-slate-200 transition-colors uppercase tracking-widest"
      >
        Clear Filters
      </button>
    </div>
  );
}
