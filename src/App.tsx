/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import ProductDetail from './pages/ProductDetail';

export default function App() {
  const [currentPath, setCurrentPath] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');

  // Simple routing logic based on state
  const renderPage = () => {
    if (currentPath.startsWith('product_')) {
      const productId = currentPath.split('_')[1];
      return <ProductDetail productId={productId} onNavigate={setCurrentPath} />;
    }
    
    switch (currentPath) {
      case 'home':
        return <Home onNavigate={setCurrentPath} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigate={setCurrentPath} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />;
    }
  };

  // Scroll to top on navigation
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPath]);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header currentPath={currentPath} onNavigate={setCurrentPath} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}
