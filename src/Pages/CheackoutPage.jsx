import { useState } from "react";
import { NavLink } from "react-router";
import { useCart } from "react-use-cart";
import toast from "react-hot-toast";
import EmptyCart from "../Components/EmptyCart";
import BackButton from "../Components/BackButton";
import emailjs from "@emailjs/browser";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  payment: "cod",
};

function validate(values) {
  const errors = {};
  if (values.fullName.trim().length < 3) {
    errors.fullName = "Please enter your full name";
  }
  if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address";
  }
  if (!/^[0-9+\s-]{8,15}$/.test(values.phone.trim())) {
    errors.phone = "Please enter a valid Phone number";
  }
  if (values.address.trim().length < 5) {
    errors.address = "Please enter your full address";
  }
  if (values.city.trim().length < 2) {
    errors.city = "Please enter your city";
  }
  return errors;
}

function Field({
  label,
  name,
  type = "text",
  value,
  error,
  onChange,
  className = "",
}) {
  return (
    <div className={`mb-3 ${className}`}>
      <label htmlFor={name} className="form-label fw-semibold">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        className={`form-control ${error ? "is-invalid" : ""}`}
      />
      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  );
}

function CheckoutPage() {
  const { items, cartTotal, totalItems, emptyCart, isEmpty } = useCart();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);

  // Coupon States
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");

  // Calculate Discount
  const discountAmount = (cartTotal * discount) / 100;
  const finalTotal = cartTotal - discountAmount;

  // Apply Coupon
  function applyCoupon() {
    const code = coupon.trim().toUpperCase();

    if (code === "ENG") {
      setDiscount(10);
      setCouponMessage("Coupon applied successfully! 🎉");
      toast.success("10% discount applied!");
    } else if (code === "HEBA") {
      setDiscount(20);
      setCouponMessage("Coupon applied successfully! 🎉");
      toast.success("20% discount applied!");
    } else {
      setDiscount(0);
      setCouponMessage("Invalid coupon code!");
      toast.error("Invalid coupon code!");
    }
  }

  // Remove Coupon
  function removeCoupon() {
    setDiscount(0);
    setCoupon("");
    setCouponMessage("");
  }

  // Handle Coupon Input
  function handleCouponChange(e) {
    setCoupon(e.target.value);
    setCouponMessage("");
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      toast.error("Please fix the highlighted fields");
      return;
    }

    const newOrder = {
      id: `ZAY-${Date.now().toString().slice(-6)}`,
      date: new Date().toISOString(),
      customer: { ...form },
      items: items.map(({ id, title, price, quantity, thumbnail }) => ({
        id,
        title,
        price,
        quantity,
        thumbnail,
      })),
      subtotal: cartTotal,
      discount,
      discountAmount,
      couponCode: discount > 0 ? coupon.trim().toUpperCase() : null,
      total: finalTotal,
    };

    // Format products for the email
    const orderItems = newOrder.items
      .map(
        (item) =>
          `${item.title} | Quantity: ${item.quantity} | Price: $${item.price} | Total: $${(item.price * item.quantity).toFixed(2)}`,
      )
      .join("\n\n");

    const templateParams = {
      order_id: newOrder.id,
      order_date: new Date().toLocaleString(),
      customer_name: form.fullName,
      customer_email: form.email,
      customer_phone: form.phone,
      customer_address: form.address,
      customer_city: form.city,
      order_items: orderItems,
      subtotal: cartTotal.toFixed(2),
      discount: `${discount}% (-$${discountAmount.toFixed(2)})`,
      coupon_code: newOrder.couponCode || "No coupon",
      total: finalTotal.toFixed(2),
      payment_method:
        form.payment === "cod" ? "Cash on Delivery" : "Online Payment (Demo)",
    };

    try {
      setLoading(true);

      // Send order email
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_ORDER_TEMPLATE_ID,
        templateParams,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        },
      );

      // Save order locally after successful email
      const saved = JSON.parse(localStorage.getItem("orders") || "[]");
      const orders = Array.isArray(saved) ? saved : [];

      localStorage.setItem("orders", JSON.stringify([newOrder, ...orders]));

      setOrder(newOrder);
      emptyCart();

      toast.success("Your order has been placed successfully!");

      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.error("Order submission failed:", error);
      toast.error("Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Success screen
  if (order) {
    return (
      <div className="container py-5 text-center min-vh-100">
        <i className="fa-solid fa-circle-check fa-5x text-success mb-4"></i>
        <h1 className="fw-bold mb-2">Thank you for your order!</h1>
        <p className="text-secondary mb-1">
          Your order number is <strong>{order.id}</strong>
        </p>
        <p className="text-secondary mb-4">
          Total: <strong>${order.total.toFixed(2)}</strong> · We will contact
          you on {order.customer.phone}
        </p>
        <NavLink
          to="/products"
          className="btn btn-success rounded-pill px-5 py-3"
        >
          Continue Shopping
        </NavLink>
      </div>
    );
  }

  // Empty cart
  if (isEmpty) {
    return <EmptyCart />;
  }

  return (
    <div className="container py-5">
      <h1 className="fw-bold mb-4">Checkout</h1>

      <form onSubmit={handleSubmit} noValidate>
        <div className="row g-4">
          {/* Shipping details */}
          <div className="col-lg-7">
            <div className="bg-white rounded-4 shadow-sm p-4">
              <h5 className="fw-bold mb-4">Shipping Details</h5>

              <Field
                label="Full Name"
                name="fullName"
                value={form.fullName}
                error={errors.fullName}
                onChange={handleChange}
              />
              <div className="row">
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  className="col-md-6"
                  value={form.email}
                  error={errors.email}
                  onChange={handleChange}
                />
                <Field
                  label="Phone"
                  name="phone"
                  type="tel"
                  className="col-md-6"
                  value={form.phone}
                  error={errors.phone}
                  onChange={handleChange}
                />
              </div>
              <Field
                label="Address"
                name="address"
                value={form.address}
                error={errors.address}
                onChange={handleChange}
              />
              <Field
                label="City"
                name="city"
                value={form.city}
                error={errors.city}
                onChange={handleChange}
              />

              <h5 className="fw-bold mt-4 mb-3">Payment Method</h5>
              <div className="form-check mb-2">
                <input
                  className="form-check-input"
                  type="radio"
                  name="payment"
                  id="payment-cod"
                  value="cod"
                  checked={form.payment === "cod"}
                  onChange={handleChange}
                />
                <label className="form-check-label" htmlFor="payment-cod">
                  Cash on delivery
                </label>
              </div>
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="payment"
                  id="payment-online"
                  value="online"
                  checked={form.payment === "online"}
                  onChange={handleChange}
                />
                <label className="form-check-label" htmlFor="payment-online">
                  Pay online (demo, no real payment)
                </label>
              </div>
            </div>
          </div>

          {/* Order summary */}
          <div className="col-lg-5">
            <div className="bg-white rounded-4 shadow-sm p-4">
              <h5 className="fw-bold mb-4">
                Order Summary ({totalItems} items)
              </h5>

              {items.map((item) => (
                <div
                  key={item.id}
                  className="d-flex align-items-center gap-3 mb-3"
                >
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    width="56"
                    height="56"
                    style={{ objectFit: "contain" }}
                  />
                  <div className="flex-grow-1">
                    <div className="fw-semibold">{item.title}</div>
                    <small className="text-secondary">
                      Qty: {item.quantity}
                    </small>
                  </div>
                  <span className="fw-semibold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}

              <hr />
              <div className="d-flex justify-content-between mb-2">
                <span className="text-secondary">Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="mb-4">
                <label className="form-label fw-semibold">Have a coupon?</label>

                <div className="input-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter coupon code"
                    value={coupon}
                    onChange={handleCouponChange}
                    disabled={discount > 0}
                  />

                  {discount > 0 ? (
                    <button
                      className="btn btn-outline-danger"
                      onClick={removeCoupon}
                      type="button"
                    >
                      Remove
                    </button>
                  ) : (
                    <button
                      className="btn btn-success"
                      onClick={applyCoupon}
                      disabled={!coupon.trim()}
                      type="button"
                    >
                      Apply
                    </button>
                  )}
                </div>

                {couponMessage && (
                  <small
                    className={`d-block mt-2 ${
                      discount > 0 ? "text-success" : "text-danger"
                    }`}
                  >
                    {couponMessage}
                  </small>
                )}
              </div>

              <div className="d-flex justify-content-between mb-2">
                <span className="text-secondary">Shipping</span>
                <span className="text-success fw-semibold">Free</span>
              </div>
              {discount > 0 && (
                <div className="d-flex justify-content-between mb-3">
                  <span className="text-success">Discount ({discount}%)</span>

                  <span className="text-success fw-semibold">
                    -${discountAmount.toFixed(2)}
                  </span>
                </div>
              )}
              <hr />
              <div className="d-flex justify-content-between align-items-center mb-4">
                <span className="fw-bold">Total</span>

                <span className="cart-grand-total">
                  ${finalTotal.toFixed(2)}
                </span>
              </div>

              <button
                type="submit"
                className="btn btn-success w-100 rounded-pill py-3 fw-semibold"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Sending Order...
                  </>
                ) : (
                  "Place Order"
                )}
              </button>

              <BackButton title="Cart" />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default CheckoutPage;
