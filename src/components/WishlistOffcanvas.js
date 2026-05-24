import React from "react";

function WishlistOffcanvas({ wishlist, removeFromWishlist }) {
  return (
    <div
      className="offcanvas offcanvas-start art-theme-offcanvas"
      tabIndex="-1"
      id="offcanvasWishlist"
      aria-labelledby="offcanvasWishlistLabel">
      <div className="offcanvas-header border-bottom">
        <h5 className="offcanvas-title fw-bold" id="offcanvasWishlistLabel">
          <i className="fas fa-heart me-2 text-danger"></i>
          My Wishlist
        </h5>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="offcanvas"
        ></button>
      </div>
      <div className="offcanvas-body d-flex flex-column">
        {wishlist.length === 0 ? (
          <p className="text-muted fs-4 text-center mt-4">
            Your favorite pieces will appear here 
          </p>
        ) : (
          <>
          {wishlist.map((item) => (
          <div key={item.id} className="d-flex align-items-center mb-3">
             <img
             src={item.img}
             alt={item.title}
             style={{ width: "60px", marginRight: "10px" }}/>
             <div className="flex-grow-1">
             <h6 className="mb-0 fw-bold">{item.title}</h6>
             <small className="text-muted">{item.desc}</small>
             <div className="text-warning fw-bold">
             ${item.price}
             </div>
          </div>
          <button
          className="btn btn-sm btn-outline-danger"
          onClick={() => removeFromWishlist(item.id)}>
           <i className="fas fa-trash"></i>
          </button>
      </div>
    ))}
     </>
   )}
   </div> 
   </div>
  );
}

export default WishlistOffcanvas;