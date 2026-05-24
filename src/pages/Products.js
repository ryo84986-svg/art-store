import React from 'react';
import { Offcanvas } from 'bootstrap';
import Footer from '../components/Footer';
import img1 from "../assets/img1.jpeg";
import img2 from "../assets/img2.jpeg";
import img3 from "../assets/img3.jpeg";
import img4 from "../assets/img4.jpeg";
import img5 from "../assets/img5.jpeg";
import img6 from "../assets/img6.jpeg";
import img7 from "../assets/img7.jpeg";
import img8 from "../assets/img8.jpeg";
import img9 from "../assets/img9.jpeg";

function Products({setCart, setWishlist}) {
  const products = [
    {
      id: 1,
      title: "Ethereal Love",
      price: 120,
      img: img1,
      desc: "Acrylic on Canvas | 60x80 cm",
    },
    {
      id: 2,
      title: "Rustic Harvest",
      price: 70,
      img: img2,
      desc: "Watercolor on Paper | 30x40 cm",
    },
    {
      id: 3,
      title: "Tropical Twilight",
      price: 45,
      img: img3,
      desc: "Watercolor on Paper | 30x40 cm",
    },
    {
      id: 4,
      title: "Starry Night Reverie",
      price: 85,
      img: img4,
      desc: "Gouache on Paper | 21x29.7 cm (A4)",
    },
    {
      id: 5,
      title: "Frog Painting",
      price: 50,
      img: img5,
      desc: "Gouache on Paper | 21x29.7 cm (A4)",
    },
    {
      id: 6,
      title: "Lone Radiance",
      price: 30,
      img: img6,
      desc: "Gouache on Paper | 21x29.7 cm (A4)",
    },
    {
      id: 7,
      title: "Lunar Koi Pond",
      price: 70,
      img: img7,
      desc: "Watercolor on Paper | 30x40 cm",
    },
    {
      id: 8,
      title: "Crimson Canopy",
      price: 60,
      img: img8,
      desc: "Acrylic on Paper | 30x40 cm",
    },
    {
      id: 9,
      title: "The Curious Shadow",
      price: 50,
      img: img9,
      desc: "Gouache on Paper | 21x29.7 cm (A5)",
    },
  ];


  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
    const offcanvasElement = document.getElementById("offcanvasCart");
    const offcanvas = new Offcanvas(offcanvasElement);
    offcanvas.show();
  };  
  const addToWishlist = (product) => {
    setWishlist((prev) => [...prev, product]);
     const offcanvasElement = document.getElementById("offcanvasWishlist");
     const offcanvas = new Offcanvas(offcanvasElement);
     offcanvas.show();
  };

  return (
    <div>
    <section className="products py-5" id="products">
      <div className="container">
        <div className="text-center mb-5">
          <h1 className="display-4 fw-bold">
            Featured <span>Items</span>
          </h1>
        </div>
        <div className="row g-4">
          {products.map((p) => (
            <div className="col-lg-4 col-md-6" key={p.id}>
              <div className="card product-card h-100 border-0 shadow-sm">
                <div className="product-img-container">
                  <img
                    src={p.img}
                    className="card-img-top p-3"
                    alt={p.title}
                  />
                  <div
                    className="wishlist-icon"
                    onClick={() => addToWishlist(p)}
                    style={{ cursor: "pointer" }}
                  >
                    <i className="fas fa-heart"></i>
                  </div>
                </div>
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold">
                    {p.title}
                  </h5>

                  <p className="text-muted fs-6 mb-2">
                    {p.desc}
                  </p>

                  <p className="product-price fs-4 fw-bold">
                    ${p.price}.00
                  </p>
                  
                  <button
                    className="btn btn-add-cart fs-4 px-4"
                    onClick={() => addToCart(p)}
                  >
                    Add To Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    <Footer/>
    </div>
  );
}

export default Products;