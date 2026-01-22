import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import About from './pages/About';
import Contact from './pages/Contact';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleNavigate = (page) => {
    setCurrentPage(page);
    setSelectedProduct(null);
    window.scrollTo(0, 0);
  };

  const handleProductDetails = (product) => {
    setSelectedProduct(product);
    setCurrentPage('products');
  };

  const handleOrderComplete = () => {
    setCurrentPage('home');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} onProductDetails={handleProductDetails} />;
      case 'products':
        return <Products onProductDetails={handleProductDetails} />;
      case 'cart':
        return <Cart onCheckout={() => handleNavigate('checkout')} />;
      case 'checkout':
        return <Checkout onOrderComplete={handleOrderComplete} />;
      case 'about':
        return <About onNavigate={handleNavigate} />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigate={handleNavigate} onProductDetails={handleProductDetails} />;
    }
  };

  return (
    <CartProvider>
      <div className="app">
        <Header onNavigate={handleNavigate} currentPage={currentPage} />
        <main className="main-content">
          {selectedProduct && <ProductDetail product={selectedProduct} onClose={() => setSelectedProduct(null)} />}
          {renderPage()}
        </main>
        <Footer onNavigate={handleNavigate} />
      </div>
    </CartProvider>
  );
}

export default App;
