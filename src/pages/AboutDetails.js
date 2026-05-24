import React from 'react';
import img40 from '../assets/img40.jpeg';
import img42 from '../assets/img42.jpeg';
import img43 from '../assets/img43.jpeg';
import img44 from '../assets/img44.jpeg';
import Footer from '../components/Footer';

const AboutDetails = () => {
  return (
    <div>
    <section className="about-details">
      <div className="container">
        <h1>Discover Our Artistic World</h1>
        <p>
           Our Art Store was founded with a deep love for creativity and
           artistic expression. We believe that art has the power to bring
           emotion, warmth, and inspiration into everyday life.
        </p>
        <p>
           Every painting in our collection is carefully selected to reflect
           originality and elegance. From abstract designs to calming
           landscapes, our artworks are made to transform ordinary spaces
           into meaningful environments.
        </p>
        <p>
            We proudly support passionate artists who dedicate their talent
            and imagination to creating hand-painted masterpieces using
            premium materials and modern artistic techniques.
        </p>
        <p>
            Our mission is simple: to help people connect with art that
            reflects their personality, style, and emotions.
        </p>
        <div className="images">
          <img src={img40} alt="Photo not found" />
          <img src={img42} alt="Photo not found" />
          <img src={img43} alt="Photo not found" />
          <img src={img44} alt="Photo not found" />
        </div>
      </div>
    </section>
    <Footer/>
    </div>

  );
}

export default AboutDetails;