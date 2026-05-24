import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import AboutDetails from './pages/AboutDetails';
import Products from './pages/Products';
import CartOffcanvas from './components/CartOffcanvas';
import WishlistOffcanvas from './components/WishlistOffcanvas';
import Review from './pages/Review';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import Login from './pages/Login';

function App() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const removeFromWishlist = (id) => {
  setWishlist((prev) => prev.filter((item) => item.id !== id));
};
  const removeFromCart = (id) => {
  setCart((prev) => prev.filter((item) => item.id !== id));
};
  return (
    <BrowserRouter>
    <Navbar/>
    <CartOffcanvas
    cart={cart}
    removeFromCart={removeFromCart}/>
    <WishlistOffcanvas
     wishlist={wishlist}
     removeFromWishlist={removeFromWishlist}/>

    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About />} />
      <Route path="/aboutdetails" element={<AboutDetails />} />
      <Route path="/products" element={<Products setCart={setCart} setWishlist={setWishlist}/>} />
      <Route path="/review" element={<Review />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
    </Routes>
    </BrowserRouter>
  );
}

export default App;