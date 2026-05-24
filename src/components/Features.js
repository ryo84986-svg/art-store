import React from 'react';

const Features = () => {
  return (
    <section className="features py-5 bg-light">
      <div className="container">
        <div className="row text-center g-4 justify-content-center">
          <div className="col-md-4">
            <div className="feature-box p-4 shadow-sm bg-white rounded">
              <i className="fa-solid fa-truck-fast fa-3x mb-3 main-color"></i>
              <h5 className="fw-bold">
                Free Shipping
              </h5>
              <p className="text-muted fs-6 mb-0">
                On All Orders
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="feature-box p-4 shadow-sm bg-white rounded">
              <i className="fa-solid fa-rotate-left fa-3x mb-3 main-color"></i>
              <h5 className="fw-bold">
                7 Days Returns
              </h5>
              <p className="text-muted fs-6 mb-0">
                Moneyback Guarantee
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="feature-box p-4 shadow-sm bg-white rounded">
              <i className="fa-solid fa-gift fa-3x mb-3 main-color"></i>
              <h5 className="fw-bold">
                Special Gift
              </h5>
              <p className="text-muted fs-6 mb-0">
                With Every Purchase
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Features;