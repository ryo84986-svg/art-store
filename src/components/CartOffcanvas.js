import React from "react";

function CartOffcanvas({ cart, removeFromCart }) {
  return (
    <div
      className="offcanvas offcanvas-end art-theme-offcanvas"
      tabIndex="-1"
      id="offcanvasCart"
      aria-labelledby="offcanvasCartLabel">
    
      <div className="offcanvas-header border-bottom">
        <h5 className="offcanvas-title fw-bold" id="offcanvasCartLabel">
          <i className="fas fa-palette me-2 text-warning"></i>
          Your Art Cart
        </h5>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="offcanvas"
        ></button>
      </div>
      <div className="offcanvas-body d-flex flex-column">
        {cart.length === 0 ? (
          <p className="text-muted fs-5 text-center mt-4">
            Your cart is empty 
          </p>
        ) : (
          <>

           {cart.map((item, index) => (
            <div key={index} className="d-flex align-items-center mb-3">
             <img
              src={item.img}
              alt={item.title}
              style={{ width: "60px", marginRight: "10px" }}
             />
             <div className="flex-grow-1">
               <h6 className="mb-0 fw-bold">{item.title}</h6>
               <small className="text-muted">{item.desc}</small>
               <div className="text-warning fw-bold">
                ${item.price}
               </div>
             </div>

            <button
              className="btn btn-sm btn-outline-danger"
              onClick={() => removeFromCart(item.id)}>
              <i className="fas fa-trash"></i>
           </button>
          </div>
        ))}
        </>
        )}
        <div className="mt-auto border-top pt-4">
          <div className="d-flex justify-content-between mb-3 fw-bold fs-5">
            <span>Total Amount:</span>
            <span>
              ${cart.reduce((sum, item) => sum + item.price, 0)}
            </span>
          </div>
          <button
            className="btn btn-checkout w-100 py-3 rounded-pill fw-bold shadow-sm"
            onClick={() => alert("Your order is being processed...")}>
            Proceed to Checkout
          </button>
          <button
            className="btn btn-link w-100 mt-2 fs-5 text-decoration-none text-muted small"
            data-bs-dismiss="offcanvas">
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartOffcanvas;