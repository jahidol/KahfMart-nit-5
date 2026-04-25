import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '../../types';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group relative bg-white border border-slate-100 rounded-2xl p-4 card-hover cursor-pointer group flex flex-col h-full">
      {/* Badge */}
      {product.featured && (
        <div className="absolute top-6 left-6 z-10">
          <span className="bg-indigo-600 text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm uppercase tracking-wider">
            Featured
          </span>
        </div>
      )}

      {/* Image Container */}
      <div className="w-full aspect-square bg-slate-100 rounded-xl mb-4 overflow-hidden relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow">
        <h3 className="font-semibold text-slate-800 mb-0.5 group-hover:text-indigo-600 transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-slate-500 mb-4 line-clamp-1">{product.category}</p>

        <div className="flex justify-between items-center mt-auto">
          <span className="text-lg font-bold text-slate-800 tracking-tight">
            BDT {product.price.toLocaleString()}
          </span>
          <button 
            className="bg-slate-900 text-white p-2.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 shadow-lg hover:bg-slate-800"
            aria-label="Add to cart"
          >
            <ShoppingCart className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
