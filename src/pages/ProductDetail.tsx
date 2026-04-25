import { products } from '../data';
import { ArrowLeft, ShoppingCart, CheckCircle, ShieldCheck, Truck, ArrowRight, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface ProductDetailProps {
  productId: string;
  onNavigate: (path: string) => void;
}

export default function ProductDetail({ productId, onNavigate }: ProductDetailProps) {
  const [activeTab, setActiveTab] = useState<'specification' | 'description'>('specification');
  const product = products.find(p => p.id === productId);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-slate-50">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Product Not Found</h2>
        <button 
          onClick={() => onNavigate('home')}
          className="text-indigo-600 font-bold hover:underline"
        >
          Return to Store
        </button>
      </div>
    );
  }

  const handleOrderNow = () => {
    // Open a Google Form in a new tab. 
    // This is a placeholder standard form link. The prefill parameter (usp=pp_url&entry.xxx=...) can be adapted by the user later.
    const formUrl = `https://docs.google.com/forms/d/e/1FAIpQLScJp8A-vS7U69q6p9Wn8G76M5eI0sE8tX7m1iZw9zW_7s9I4g/viewform?usp=pp_url&entry.123456789=${encodeURIComponent(product.name)}`;
    window.open(formUrl, '_blank');
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Navigation */}
        <button 
          onClick={() => onNavigate('home')}
          className="flex items-center space-x-2 text-sm font-bold text-slate-500 hover:text-slate-900 mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to products</span>
        </button>

        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 p-8 lg:p-12">
            
            {/* Left: Image gallery */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="aspect-square bg-slate-100 rounded-2xl overflow-hidden relative border border-slate-100">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                {product.featured && (
                  <div className="absolute top-6 left-6 z-10">
                    <span className="bg-indigo-600 text-white text-[10px] font-bold px-3 py-1.5 rounded uppercase tracking-widest shadow-md">
                      Featured Item
                    </span>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Right: Product Info */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col justify-center"
            >
              <div className="mb-2 text-xs font-bold text-indigo-600 uppercase tracking-widest">
                {product.category}
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
                {product.name}
              </h1>
              
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center space-x-1">
                  <span className="text-sm font-bold text-slate-700">{product.rating}</span>
                  <div className="flex text-yellow-400">
                    {'★'.repeat(Math.round(product.rating))}
                    {'☆'.repeat(5 - Math.round(product.rating))}
                  </div>
                </div>
                <span className="text-slate-300">|</span>
                <span className="text-sm text-slate-500 font-medium">In Stock Validation</span>
              </div>

              <div className="text-3xl font-black text-slate-900 mb-8 font-mono">
                BDT {product.price.toLocaleString()}
              </div>

              {/* Tabs: Specifications & Description */}
              <div className="mb-10">
                <div className="flex space-x-6 border-b border-slate-200 mb-6 font-bold text-sm">
                  {product.specs && (
                    <button
                      className={`pb-3 transition-colors relative ${activeTab === 'specification' ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-800'}`}
                      onClick={() => setActiveTab('specification')}
                    >
                      Specifications
                      {activeTab === 'specification' && (
                        <motion.div layoutId="activeTab" className="absolute left-0 right-0 bottom-0 h-0.5 bg-indigo-600" />
                      )}
                    </button>
                  )}
                  <button
                    className={`pb-3 transition-colors relative ${(!product.specs || activeTab === 'description') ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-800'}`}
                    onClick={() => setActiveTab('description')}
                  >
                    Description
                    {(!product.specs || activeTab === 'description') && (
                      <motion.div layoutId="activeTab" className="absolute left-0 right-0 bottom-0 h-0.5 bg-indigo-600" />
                    )}
                  </button>
                </div>

                <div className="min-h-[150px]">
                  <AnimatePresence mode="wait">
                    {activeTab === 'specification' && product.specs ? (
                      <motion.div
                        key="specs"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="flex flex-col gap-y-3"
                      >
                        {product.specs.map((spec, index) => (
                          <div key={index} className="flex justify-between items-center py-1 border-b border-slate-100 border-dashed last:border-0">
                            <span className="text-slate-500 text-sm font-medium">{spec.label}</span>
                            <span className="text-slate-900 text-sm font-semibold text-right">{spec.value}</span>
                          </div>
                        ))}
                      </motion.div>
                    ) : (
                      <motion.div
                        key="desc"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="text-slate-600 leading-relaxed text-base pt-1"
                      >
                        {product.longDescription || product.description}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <button 
                  onClick={handleOrderNow}
                  className="flex-1 bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-200 flex items-center justify-center space-x-2"
                >
                  <span>Order Now</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
                <button className="flex-1 bg-slate-100 text-slate-900 border border-slate-200 px-8 py-4 rounded-xl font-bold hover:bg-slate-200 transition-all flex items-center justify-center space-x-2">
                  <ShoppingCart className="h-5 w-5" />
                  <span>Add to Cart</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <div className="flex flex-col items-center text-center space-y-2">
                  <Truck className="h-6 w-6 text-indigo-600" />
                  <span className="text-xs font-bold text-slate-700">All Bangladesh Home Delivery</span>
                </div>
                <div className="flex flex-col items-center text-center space-y-2">
                  <CheckCircle className="h-6 w-6 text-indigo-600" />
                  <span className="text-xs font-bold text-slate-700">100% Authentic</span>
                </div>
                <div className="flex flex-col items-center text-center space-y-2">
                  <ShieldCheck className="h-6 w-6 text-indigo-600" />
                  <span className="text-xs font-bold text-slate-700">Secure Checkout</span>
                </div>
              </div>

              {/* bKash Mock Design */}
              <div className="mt-6 bg-pink-50 border border-pink-100 rounded-2xl p-5 relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="absolute -right-4 -top-8 w-24 h-24 bg-pink-500/10 rounded-full blur-2xl pointer-events-none"></div>
                
                <div className="flex items-center space-x-4 relative z-10 w-full sm:w-auto">
                  <div className="bg-[#e2136e] w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-md shadow-[#e2136e]/20">
                    <Send className="h-5 w-5 text-white ml-0.5" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-slate-900 text-sm md:text-base">bKash Send Money</span>
                    </div>
                    <div className="text-xs text-slate-500 flex items-center space-x-1 mt-0.5">
                      <span>ডেলিভারি চার্জ অগ্রিম দিতে হবে:</span>
                      <span className="font-mono font-bold text-slate-700 bg-white px-1.5 py-0.5 rounded border border-slate-200">০১৭XXXXXXXX</span>
                    </div>
                  </div>
                </div>
                
                <div className="text-left sm:text-right relative z-10 bg-white sm:bg-transparent p-3 sm:p-0 rounded-xl border border-slate-100 sm:border-transparent w-full sm:w-auto flex-shrink-0">
                  <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-0.5">ডেলিভারি চার্জ</div>
                  <div className="font-black text-[#e2136e] font-mono text-lg">১৫০ ৳</div>
                </div>
              </div>

            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
