import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div>
    <section className="home" id="home">
      <div className="content">
        <h3>Canvas of Creativity</h3>
        <span>
          Original Art & Hand-Painted Masterpieces
        </span>
        <p>
          Transform your space with unique artwork that reflects your style.
          Explore our curated collection of vibrant paintings designed to inspire.
        </p>
        <Link to="/products" className="btn">
          Shop Now
        </Link>
      </div>
    </section>
    <Footer/>
    </div>
  );
}

export default Home;