import React from 'react';
import img28 from "../assets/img28.jpeg";
import img33 from "../assets/img33.jpeg";
import img35 from "../assets/img35.jpeg";
import img36 from "../assets/img36.jpeg";
import img37 from "../assets/img37.jpeg";
import img38 from "../assets/img38.jpeg";
import img39 from "../assets/img39.jpeg";
import img46 from "../assets/img46.jpeg";
import img27 from "../assets/img27.jpeg";
import Footer from '../components/Footer';

function Review() {
    return(
    <div>
      <section id="review">
       <div className="container">
        <div className="text-center mb-5">
            <h1 className="display-5 fw-bold mb-3 ">
                What Our <span className="review-title-yellow">Customers Say</span>
            </h1>
            <h2 className="h5 text-uppercase fs-2 fw-normal mt-3">About Us
            </h2>
            <p className="text-muted fs-5 mt-3">
                Hear what our amazing community has to say about their unique art pieces
            </p>
        </div>

        <div id="customerCarousel" className="carousel slide" data-bs-ride="carousel">
            <div className="carousel-inner">
                <div className="carousel-item active">
                    <div className="row g-4 px-5">

                        <div className="col-md-4">
                            <div className="review-card">
                                <img src={img28} className="profile-img" alt="User" />
                                <h5 className="fw-bold">Lina J.</h5>
                                <p className="text-warning mb-2">★★★★★</p>
                                <p className="review-text">
                                    The colors are so vibrant!
                                    It looks even better than the photos.
                                    Truly a piece of soul.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="review-card">
                                <img src={img38} className="profile-img" alt="User" />
                                <h5 className="fw-bold">Samer M.</h5>
                                <p className="text-warning mb-2">★★★★★</p>
                                <p className="review-text">
                                    Fast shipping and the packaging was very secure.
                                    I love my new watercolor painting.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="review-card">
                                <img src={img33} className="profile-img" alt="User" />
                                <h5 className="fw-bold">Aya H.</h5>
                                <p className="text-warning mb-2">★★★★★</p>
                                <p className="review-text">
                                    Amazing details. You can feel the texture of the acrylic.
                                    Highly recommended artist!
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

                <div className="carousel-item">
                    <div className="row g-4 px-5">

                        <div className="col-md-4">
                            <div className="review-card">
                                <img src={img37} className="profile-img" alt="User" />
                                <h5 className="fw-bold">Rami K.</h5>
                                <p className="text-warning mb-2">★★★★★</p>
                                <p className="review-text">
                                    A perfect addition to my office.
                                    The Gouache colors are very rich and deep.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="review-card">
                                <img src={img35} className="profile-img" alt="User" />
                                <h5 className="fw-bold">Nour A.</h5>
                                <p className="text-warning mb-2">★★★★★</p>
                                <p className="review-text">
                                    Beautiful art and great customer service.
                                    Will definitely buy again.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="review-card">
                                <img src={img36} className="profile-img" alt="User" />
                                <h5 className="fw-bold">Hadi S.</h5>
                                <p className="text-warning mb-2">★★★★★</p>
                                <p className="review-text">
                                    The Ethereal Love painting changed the
                                    vibe of my room. So peaceful.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

                <div className="carousel-item">
                    <div className="row g-4 px-5">
                        <div className="col-md-4">
                            <div className="review-card">
                                <img src={img39} className="profile-img" alt="User" />
                                <h5 className="fw-bold">Antoine B.</h5>
                                <p className="text-warning mb-2">★★★★★</p>
                                <p className="review-text">
                                    I am amazed by the 'Starry Night' version.
                                    It has its own modern touch while keeping the original vibe.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="review-card">
                                <img src={img46} className="profile-img" alt="User" />
                                <h5 className="fw-bold">Jisoo K.</h5>
                                <p className="text-warning mb-2">★★★★★</p>
                                <p className="review-text">
                                    The order arrived earlier than expected.
                                    The packaging was so artistic, I didn't want to open it!
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="review-card">
                                <img src={img27} className="profile-img" alt="User" />
                                <h5 className="fw-bold">Rami L.</h5>
                                <p className="text-warning mb-2">★★★★★</p>
                                <p className="review-text">
                                    Great communication with the artist.
                                    She helped me pick the right size for my living room wall.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#customerCarousel"
                data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            </button>

            <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#customerCarousel"
                data-bs-slide="next"
            >
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
            </button>
        </div>
    </div>
</section>
<Footer/>
</div>
);
}
export default Review;