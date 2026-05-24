import React from 'react';
import { Link } from 'react-router-dom';
import img11 from '../assets/img11.jpeg';
import Features from '../components/Features';
import Footer from '../components/Footer';

const About = () => {
  return (
    <div>
    <section className="about py-5" id="about">
      <div className="container">
        <div className="text-center mb-5">
          <h1 className="display-4 fw-bold product-title">
            About <span className="product-title-us"> Us</span>
          </h1>
        </div>
        <div className="row align-items-center">
          <div className="col-md-6">
            <img src={img11} className="img-fluid rounded shadow" alt="About Us"/>
          </div>
          <div className="col-md-6 ps-md-6">
            <h2 className="display-4 fw-bold mb-4">
              About Our Art Store
            </h2>
            <p className="lead text-muted">
              We bring the beauty of hand-painted masterpieces to your home.
              Each stroke is a story, and each canvas is a piece of soul.
              Our collection features a diverse range of styles, from modern
              abstracts to classic landscapes, all crafted by passionate artists
              dedicated to bringing creativity into your daily life.
            </p>
            <Link to="/aboutdetails" className="btn btn-outline-dark btn-lg">
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
    <Features/>
    <Footer/>
    </div> 

  );
}

export default About;