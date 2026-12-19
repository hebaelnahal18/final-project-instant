import { NavLink } from "react-router";
import { useCart } from "react-use-cart";
import "../Styles/Cart.css";
import { useState } from "react";
import ConfirmModal from "../Components/ConfirmModel";

function CartPage() {
  const [showModal, setShowModal] = useState(false);

  const {
    items,
    updateItemQuantity,
    removeItem,
    cartTotal,
    totalItems,
    totalUniqueItems,
    emptyCart,
    isEmpty,
  } = useCart();

  if (isEmpty) {
    return (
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
    );
  }

  return (
    <div className="container py-5 min-vh-100 cart-page">
      {/* Page Heading */}
      <div className="mb-5">
        <h1 className="fw-bold text-dark mb-2">Shopping Cart</h1>

        <p className="text-secondary mb-0">
          You have {totalUniqueItems} different products in your cart
        </p>
      </div>

      <div className="row g-4">
        {/* Cart Items */}
        <div className="col-lg-8">
          <div className="cart-items-box">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold mb-0">Cart Items</h5>

              <button
                onClick={() => setShowModal(true)}
                className="btn btn-sm btn-outline-danger rounded-pill px-3"
              >
                <i className="fa-solid fa-trash-can me-2"></i>
                Clear Cart
              </button>
            </div>

            {items.map((item) => (
              <div
                key={item.id}
                className="row align-items-center g-3 cart-item"
              >
                {/* Product Image */}
                <div className="col-4 col-md-3">
                  <div className="cart-image">
                    <img src={item.thumbnail} alt={item.title} />
                  </div>
                </div>

                <div className="col-8 col-md-9">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h6 className="cart-product-title">{item.title}</h6>

                      <span className="cart-product-price">
                        ${item.price.toFixed(2)}
                      </span>

                      <p className="cart-product-shipping">
                        {item.shippingInformation}
                      </p>
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="cart-remove-btn"
                      title="Remove item"
                    >
                      <i className="fa-solid fa-xmark"></i>
                    </button>
                  </div>

                  {/* Quantity & Total */}
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <div className="cart-quantity">
                      <button
                        disabled={item.quantity <= 1}
                        onClick={() =>
                          updateItemQuantity(item.id, item.quantity - 1)
                        }
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          updateItemQuantity(item.id, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>

                    <span className="cart-item-total">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            {/* Total Items */}
            <div className="d-flex justify-content-between mt-4">
              <span className="text-secondary">Total Items</span>
              <span className="fw-bold">{totalItems}</span>
            </div>
          </div>

          {/* Continue Shopping */}
          <NavLink
            to="/products"
            className="btn btn-outline-success rounded-pill px-4 py-2 mt-4 fw-semibold"
          >
            <i className="fa-solid fa-arrow-left me-2"></i>
            Continue Shopping
          </NavLink>
        </div>

        {/* Order Summary */}
        <div className="col-lg-4">
          <div className="cart-summary">
            <h5 className="fw-bold mb-4">Order Summary</h5>

            {/* Subtotal */}
            <div className="d-flex justify-content-between mb-3">
              <span className="text-secondary">Subtotal</span>

              <span className="fw-semibold">${cartTotal.toFixed(2)}</span>
            </div>

            {/* Shipping */}
            <div className="d-flex justify-content-between mb-3">
              <span className="text-secondary">Shipping</span>

              <span className="text-success fw-semibold">Free</span>
            </div>

            <hr />

            {/* Final Total */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <span className="fw-bold">Total</span>

              <span className="cart-grand-total">${cartTotal.toFixed(2)}</span>
            </div>

            <NavLink
              to="/checkout"
              className="cart-checkout-btn d-block text-center text-decoration-none"
            >
              Proceed to Checkout
              <i className="fa-solid fa-arrow-right ms-2"></i>
            </NavLink>
          </div>
        </div>
      </div>

      {/* Confirm Modal */}
      <ConfirmModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={() => {
          emptyCart();
          setShowModal(false);
        }}
        title="Products in Cart"
      />
    </div>
  );
}

export default CartPage;
