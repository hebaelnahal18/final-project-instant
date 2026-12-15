import { NavLink } from "react-router";
import { useCart } from "react-use-cart";
import { useFavorites } from "../Hooks/FavoritesProvider";

function Navbar() {
  const { totalItems } = useCart();
  const { favorites } = useFavorites();

  return (
    <nav className="navbar navbar-expand-lg navbar-light shadow">
      <div className="container d-flex justify-content-between align-items-center">
        <NavLink
          className="navbar-brand text-success logo h1 align-self-center"
          to="/"
        >
          Zay
        </NavLink>

        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#templatemo_main_nav"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="templatemo_main_nav">
          <ul className="navbar-nav d-flex align-items-lg-center gap-lg-3 ms-lg-auto">
            <li className="nav-item">
              <NavLink
                className="nav-link"
                style={({ isActive }) => ({
                  color: isActive ? "#69bb7e" : "#212934",
                  fontWeight: isActive ? "500" : "300",
                })}
                to="/"
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link"
                style={({ isActive }) => ({
                  color: isActive ? "#69bb7e" : "#212934",
                  fontWeight: isActive ? "500" : "300",
                })}
                to="/about"
              >
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link"
                style={({ isActive }) => ({
                  color: isActive ? "#69bb7e" : "#212934",
                  fontWeight: isActive ? "500" : "300",
                })}
                to="/products"
              >
                Shop
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link"
                style={({ isActive }) => ({
                  color: isActive ? "#69bb7e" : "#212934",
                  fontWeight: isActive ? "500" : "300",
                })}
                to="/contact"
              >
                Contact
              </NavLink>
            </li>
            <li className="nav-item d-flex align-items-center mt-2 mt-lg-0 ms-lg-2">
              <NavLink
                className={({ isActive }) =>
                  `nav-link nav-icon position-relative text-decoration-none px-2${isActive ? "active" : ""}`
                }
                to="/favorit"
              >
                <i className="far fa-heart" />
                {favorites.length > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-success text-white">
                    {favorites.length}
                  </span>
                )}
              </NavLink>
            </li>

            <li className="nav-item d-flex align-items-center mt-2 mt-lg-0 ms-lg-2">
              <NavLink
                className={({ isActive }) =>
                  `nav-link nav-icon position-relative text-decoration-none px-2${isActive ? "active" : ""}`
                }
                to="/cart"
              >
                <i className="fa fa-fw fa-cart-arrow-down text-dark" />
                {totalItems > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-success text-white">
                    {totalItems}
                  </span>
                )}
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
