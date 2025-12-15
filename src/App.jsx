import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import About from './components/About';
import Contact from './components/Contact';
import Login from './components/Login';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState(null);
  const [wishlist, setWishlist] = useState([]);

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return (
          <>
            <Hero />
            <ProductGrid wishlist={wishlist} setWishlist={setWishlist} />
          </>
        );
      case 'products':
        return <ProductGrid wishlist={wishlist} setWishlist={setWishlist} />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'login':
        return <Login setUser={setUser} setCurrentPage={setCurrentPage} />;
      default:
        return (
          <>
            <Hero />
            <ProductGrid wishlist={wishlist} setWishlist={setWishlist} />
          </>
        );
    }
  };

  return (
    <div className="App">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} user={user} setUser={setUser} wishlist={wishlist} />
      <main>
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;