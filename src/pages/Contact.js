import React from 'react';
import Footer from '../components/Footer';
function Contact() {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Message Sent Successfully!");
    };

    return (
        <div>
        <section className="contact py-5" id="contact">
            <div className="container">
                <div className="text-center mb-5">
                    <h1 className="display-4 fw-bold text-uppercase heading-style">
                        Contact <span className="heading-style-us">Us</span>
                    </h1>
                    <p className="text-muted fs-4 pt-4 mt-3">
                        We'd love to hear from you. Send us a message or find our details below.
                    </p>
                </div>
                <div className="row g-5">
                    <div className="col-md-5">
                        <h2 className="fw-bold mb-4">Get In Touch</h2>
                        <div className="d-flex align-items-center mb-4 contact-item">
                            <div className="icon-box me-3 rounded-circle d-flex align-items-center justify-content-center">
                                <i className="fas fa-map-marker-alt"></i>
                            </div>
                            <div>
                                <h6 className="fw-bold fs-4 mb-0">Address</h6>
                                <p className="text-muted fs-5 mb-0">
                                    Baalbek, Beqaa, Lebanon
                                </p>
                            </div>
                        </div>
                        <div className="d-flex align-items-center mb-4 contact-item">
                            <div className="icon-box me-3 rounded-circle d-flex align-items-center justify-content-center">
                                <i className="fas fa-phone"></i>
                            </div>

                            <div>
                                <h6 className="fw-bold fs-4 mb-0">Phone Number</h6>
                                <p className="text-muted fs-5 mb-0">
                                    (+961) 76 005 456
                                </p>
                            </div>
                        </div>

                        <div className="d-flex align-items-center mb-5 contact-item">
                            <div className="icon-box me-3 rounded-circle d-flex align-items-center justify-content-center">
                                <i className="fas fa-envelope"></i>
                            </div>
                            <div>
                                <h6 className="fw-bold fs-4 mb-0">E-Mail</h6>
                                <a
                                    href="mailto:info@artstore.com"
                                    className="text-muted text-decoration-none fs-5">
                                    info@artstore.com
                                </a>
                            </div>
                        </div>
                        <div className="follow-us-section mt-5 border-top border-warning pt-4">
                            <h5 className="fw-bold fs-4 mb-3">Follow Us:</h5>
                            <div className="d-flex gap-3">
                                <a
                                    href="https://instagram.com"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="social-icon rounded-circle d-flex align-items-center fs-4 justify-content-center"
                                >
                                    <i className="fab fa-instagram"></i>
                                </a>
                                <a
                                    href="https://www.facebook.com"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="social-icon rounded-circle d-flex align-items-center fs-4 justify-content-center"
                                >
                                    <i className="fab fa-facebook-f"></i>
                                </a>
                                <a
                                    href="https://www.pinterest.com"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="social-icon rounded-circle d-flex align-items-center fs-4 justify-content-center"
                                >
                                    <i className="fab fa-pinterest-p"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-7">
                        <div className="p-5 bg-white rounded-4 shadow-sm border">
                            <h3 className="fw-bold mb-4">Send a Message</h3>
                            <form onSubmit={handleSubmit}>
                                <div className="mb-4">
                                    <input
                                        type="text"
                                        className="form-control form-control-underlined fs-6"
                                        placeholder="Name"/>
                                </div>
                                <div className="mb-4">
                                    <input
                                        type="email"
                                        className="form-control form-control-underlined fs-6"
                                        placeholder="E-mail address"/>
                                </div>
                                <div className="mb-5">
                                    <textarea
                                        className="form-control form-control-underlined fs-6"
                                        rows="4"
                                        placeholder="Message"
                                    ></textarea>
                                </div>
                                <div className="text-end">
                                    <button
                                        type="submit"
                                        className="btn btn-warning btn-lg px-5 py-3 fw-bold rounded-pill text-uppercase"
                                    >
                                        Submit
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <Footer/>
        </div>
    );
}

export default Contact;