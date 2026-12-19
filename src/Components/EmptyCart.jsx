
import { NavLink } from 'react-router'

function EmptyCart() {
  return (
    <>
            <div className="container min-vh-100 d-flex justify-content-center align-items-center cart-page">
        <div className="text-center py-5">
          <i className="fa-solid fa-cart-shopping cart-empty-icon"></i>

          <h3 className="fw-bold mb-3">Your Cart is Empty!</h3>

          <p className="text-secondary mb-4">
            Looks like you haven't added anything to your cart yet.
          </p>

          <NavLink to="/products" className="cart-shop-btn zay-text">
          <i className="fa-solid fa-arrow-left ms-2"></i>
            Start Shopping
          </NavLink>
        </div>
      </div>
    </>
  )
}

export default EmptyCart
