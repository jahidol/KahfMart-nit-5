import { useState, useMemo } from 'react';
import { products } from '../data';
import { Category, Product } from '../types';
import ProductCard from '../components/products/ProductCard';
import FilterSidebar from '../components/products/FilterSidebar';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';

interface HomeProps {
  onNavigate: (path: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Home({ onNavigate, searchQuery, setSearchQuery }: HomeProps) {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');

  const categories: Category[] = ['All', 'Electronics', 'Fashion', 'Home', 'Accessories'];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col">
      {/* Hero Banner - Updated to match design palette */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 bg-indigo-600 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center md:text-left md:max-w-xl"
          >
            <span className="text-indigo-200 font-bold text-xs uppercase tracking-widest mb-3 block">New Arrivals 2024</span>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6 italic uppercase tracking-tighter leading-tight">
              ELEVATE YOUR <br /> DIGITAL WORLD
            </h1>
            <p className="text-lg text-indigo-100 mb-8 max-w-lg">
              Curated premium tech and lifestyle products delivered right to your door in Bangladesh.
            </p>
            <button className="bg-white text-indigo-600 px-8 py-4 rounded-xl font-black italic shadow-xl hover:bg-slate-50 transition-all transform hover:-translate-y-1 uppercase tracking-wider">
              Explore Store
            </button>
          </motion.div>
          <div className="hidden lg:block w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden h-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-full flex flex-col lg:flex-row">
          
          {/* Sidebar */}
          <aside className="lg:block lg:w-64 flex-shrink-0 border-r border-slate-200 h-full">
            <FilterSidebar
              categories={categories}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
          </aside>

          {/* Product Grid */}
          <main className="flex-1 p-8 lg:p-12 overflow-y-auto no-scrollbar">
            <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-800 uppercase tracking-tight">
                  {selectedCategory === 'All' ? 'New Arrivals' : selectedCategory}
                </h2>
                <p className="text-slate-500 text-sm">Showing {filteredProducts.length} items from all categories</p>
              </div>
              
              <select className="bg-white border border-slate-200 text-sm rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-indigo-500 outline-none text-slate-600 font-medium">
                <option>Newest First</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>

           {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                      onClick={() => onNavigate(`product_${product.id}`)}
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="py-24 text-center bg-white border border-slate-200 rounded-3xl">
                <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                   <ShoppingBag className="h-8 w-8 text-slate-300" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">No items found</h3>
                <p className="text-sm text-slate-500">Try adjusting your filters or search query.</p>
                <button 
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                  className="mt-6 text-indigo-600 font-bold border-b-2 border-indigo-600 pb-1"
                >
                  Reset filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
