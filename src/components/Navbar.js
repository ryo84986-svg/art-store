import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <header>
      <input type="checkbox" name="" id="toggler" />
      <label htmlFor="toggler" className="fa-solid fa-bars"></label>
      <Link to="/" className="logo">
        Art<span><i className="fa-solid fa-palette"></i></span>
      </Link>
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/products">Products</Link>
        <Link to="/review">Review</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <div className="icons">
        <a href="#offcanvasWishlist" data-bs-toggle="offcanvas" role="button"> 
          <i className="fa-solid fa-heart"></i>
        </a>
        <a href="#offcanvasCart" data-bs-toggle="offcanvas" role="button"> 
          <i className="fa-solid fa-cart-shopping"></i>
        </a>
        <a href="login">
          <i className="fa-solid fa-user"></i>
        </a>
      </div>
    </header>

  );
}

export default Navbar;