import { NavLink } from "react-router";
import { useCart } from "react-use-cart";
import { useFavorites } from "../Hooks/FavoritesProvider";
import { useProducts } from "../Hooks/ProductsProvider";
import { useState } from "react";

function Navbar() {
  const { totalItems } = useCart();
  const { favorites } = useFavorites();
  const { products } = useProducts();
  const [search, setSearch] = useState("");

  const filterProducts = products
    .filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase()),
    )
    .slice(0, 5);

  const navStyle = ({ isActive }) => ({
    color: isActive ? "#69bb7e" : "#212934",
    fontWeight: isActive ? "600" : "400",
  });

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-3">
      <div className="container">
        {/* Logo */}
        <NavLink className="navbar-brand text-success fw-bold fs-2 mb-0" to="/">
          Zay
        </NavLink>

        {/* Mobile Toggler */}
        <div className="d-flex align-items-center gap-3">
          <button
            className="navbar-toggler border-0"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
            aria-controls="mainNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <NavLink
            to="/cart"
            className="d-lg-none position-relative text-dark text-decoration-none rounded-circle bg-light d-flex align-items-center justify-content-center"
            style={{ width: "40px", height: "40px" }}
          >
            <i className="fa fa-shopping-cart fs-5" />

            {totalItems > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-success">
                {totalItems}
              </span>
            )}
          </NavLink>
        </div>

        <div className="collapse navbar-collapse" id="mainNavbar">
          {/* Navigation Links */}
          <ul className="navbar-nav mx-auto align-items-lg-center gap-lg-3 mt-3 mt-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link" style={navStyle} to="/">
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" style={navStyle} to="/about">
                About
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" style={navStyle} to="/review">
                Reviews
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" style={navStyle} to="/products">
                Products
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" style={navStyle} to="/contact">
                Contact
              </NavLink>
            </li>
          </ul>

          {/* Search + Favorites + Cart */}
          <div className="d-flex align-items-center gap-3 ms-lg-auto mt-3 mt-lg-0">
            {/* Search */}
            <div className="position-relative d-none d-lg-block">
              <div className="input-group">
                <input
                  value={search}
                  type="text"
                  className="form-control bg-light border-0 rounded-end-pill"
                  style={{ width: "200px" }}
                  placeholder="Search Products..."
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>

              {search.trim() !== "" && (
                <div
                  className="position-absolute bg-white shadow rounded-3 w-100 mt-2"
                  style={{ zIndex: 1000, minWidth: "230px" }}
                >
                  {filterProducts.length > 0 ? (
                    filterProducts.map((product) => (
                      <NavLink
                        key={product.id}
                        to={`/productDetails/${product.id}`}
                        onClick={() => setSearch("")}
                        className="d-block text-decoration-none text-dark p-2 border-bottom"
                      >
                        {product.title}
                      </NavLink>
                    ))
                  ) : (
                    <p className="text-muted text-center p-2 mb-0">
                      No products found
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Favorites */}
            <NavLink
              to="/favorit"
              className="position-relative text-dark text-decoration-none rounded-circle bg-light d-flex align-items-center justify-content-center"
              style={{ width: "40px", height: "40px" }}
            >
              <i className="far fa-heart fs-5" />

              {favorites.length > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-success">
                  {favorites.length}
                </span>
              )}
            </NavLink>
            <NavLink
              to="/cart"
              className="d-none d-lg-flex position-relative text-dark text-decoration-none rounded-circle bg-light align-items-center justify-content-center"
              style={{ width: "40px", height: "40px" }}
            >
              <i className="fa fa-shopping-cart fs-5" />

              {totalItems > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-success">
                  {totalItems}
                </span>
              )}
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
