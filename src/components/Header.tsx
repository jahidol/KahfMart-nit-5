import { ShoppingBag, Search, User, Menu, X, MoreVertical } from 'lucide-react';
import { useState, useEffect } from 'react';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Header({ currentPath, onNavigate, searchQuery, setSearchQuery }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY < lastScrollY - 10) {
        // Scrolling up
        if (currentScrollY > 50) setShowMobileSearch(true);
      } else if (currentScrollY > lastScrollY + 10) {
        // Scrolling down
        setShowMobileSearch(false);
        setIsMenuOpen(false);
      }
      
      if (currentScrollY < 50) {
        setShowMobileSearch(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const navItems = [
    { name: 'Home', path: 'home' },
    { name: 'About', path: 'about' },
    { name: 'Contact', path: 'contact' },
  ];

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    if (currentPath !== 'home' && e.target.value.trim() !== '') {
      onNavigate('home');
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white shrink-0 shadow-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full bg-white relative z-20">
        <div className="flex justify-between items-center h-16">
          
          {/* Mobile menu button (Moved to left side, using 3 dots) */}
          <div className="md:hidden flex items-center pr-4">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 -ml-2 rounded-md text-slate-500 hover:text-indigo-600 hover:bg-slate-50 focus:outline-none transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <MoreVertical className="h-6 w-6" />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer mr-auto md:mr-0" onClick={() => { onNavigate('home'); setSearchQuery(''); }}>
            <div className="text-xl md:text-2xl font-bold text-indigo-600 tracking-tight">KAHF MART</div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8 h-16 absolute left-1/2 -translate-x-1/2">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => onNavigate(item.path)}
                className={`h-full px-2 text-sm uppercase tracking-wider transition-all border-b-2 ${
                  currentPath === item.path 
                    ? 'border-indigo-600 text-indigo-600 font-semibold' 
                    : 'border-transparent text-slate-500 hover:text-indigo-600'
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
              <input 
                type="text" 
                placeholder="Search products..." 
                value={searchQuery}
                onChange={handleSearchChange}
                className="bg-slate-100 border border-transparent rounded-full py-1.5 pl-10 pr-4 text-sm w-48 focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all placeholder:text-slate-400"
              />
            </div>
            <button className="relative p-2 text-slate-600 hover:text-indigo-600 transition-colors" aria-label="Cart">
              <ShoppingBag className="h-6 w-6" />
              <span className="absolute top-0 right-0 bg-indigo-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold shadow-sm">2</span>
            </button>
            <button className="p-2 text-slate-600 hover:text-indigo-600 transition-colors" aria-label="Account">
              <User className="h-6 w-6" />
            </button>
          </div>

          {/* Mobile Right Actions (Always visible) */}
          <div className="md:hidden flex items-center space-x-2">
            <button 
              className="p-2 text-slate-600 hover:text-indigo-600 transition-colors"
              onClick={() => {
                setShowMobileSearch(!showMobileSearch);
                if (!showMobileSearch && currentPath !== 'home') {
                  onNavigate('home');
                }
              }}
            >
              <Search className="h-5 w-5" />
            </button>
            <button className="relative p-2 text-slate-600 hover:text-indigo-600 transition-colors">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute top-0 right-0 bg-indigo-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">2</span>
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Mobile Search Bar (Shows on Scroll Up) */}
      <div className={`md:hidden bg-slate-50 w-full overflow-hidden transition-all duration-300 ease-in-out border-t border-slate-200 ${showMobileSearch ? 'h-14 opacity-100' : 'h-0 opacity-0 border-transparent'}`}>
        <div className="px-4 py-2.5 h-full flex items-center">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={handleSearchChange}
              className="bg-white border border-slate-200 rounded-xl py-2 pl-10 pr-4 text-sm w-full focus:ring-2 focus:ring-indigo-500 outline-none transition-all shadow-sm placeholder:text-slate-400"
            />
          </div>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 absolute w-full top-full left-0 shadow-lg z-10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => {
                  onNavigate(item.path);
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-3 rounded-xl text-sm font-bold tracking-wide uppercase ${
                  currentPath === item.path
                    ? 'bg-indigo-50 text-indigo-600'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
          <div className="pt-4 pb-4 border-t border-slate-100 px-5 flex items-center justify-around text-slate-500 bg-slate-50">
             <div className="flex flex-col items-center gap-1 cursor-pointer hover:text-indigo-600">
               <User className="h-5 w-5" />
               <span className="text-[10px] uppercase font-bold tracking-widest">Account</span>
             </div>
             <div className="flex flex-col items-center gap-1 cursor-pointer hover:text-indigo-600 relative">
               <ShoppingBag className="h-5 w-5" />
               <span className="text-[10px] uppercase font-bold tracking-widest">Cart</span>
               <span className="absolute -top-2 right-1 bg-indigo-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-sm">2</span>
             </div>
          </div>
        </div>
      )}
    </header>
  );
}
