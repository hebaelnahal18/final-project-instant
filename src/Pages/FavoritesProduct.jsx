import { NavLink } from "react-router";
import { useFavorites } from "../Hooks/FavoritesProvider";
import { useCart } from "react-use-cart";
import { useState } from "react";
import ConfirmModal from "../Components/ConfirmModel";

function FavoritesProduct() {
  const { addItem } = useCart();
  const [showModal, setShowModal] = useState(false);
  const { favorites, removeFromFavorit, clearFavorites } = useFavorites();

  return (
    <>
      {favorites.length === 0 && (
        <div className="text-center py-5">
          <h3 className="text-muted">Your Favorites List Is Empty ❤️</h3>
          <p className="text-secondary">
            Start adding products to your favorites!
          </p>
          <NavLink
            to="/products"
            className="btn btn-success mt-3 px-4 rounded-pill"
          >
            <i className="fas fa-shopping-bag me-2"></i>
            Back to Products
          </NavLink>
        </div>
      )}
      {favorites.length > 0 && (
        <section className="bg-light py-5 mb-4">
          <div className="container text-center">
            <h1 className="fw-bold display-5">
              My Favorites <span className="text-success">❤️</span>
            </h1>
            <p className="text-muted fs-5">
              All your favorite products in one place.
            </p>
          </div>
        </section>
      )}
      <div className="container py-5">
        <div className="row">
          {favorites.map((product) => {
            // console.log(product.category)
            return (
              <div
                className="col-12 col-sm-6 col-md-4 col-lg-3"
                key={product.id}
              >
                <div className="card rounded-4 mb-4 product-wap rounded-0">
                  <div className="card rounded-0">
                    <img
                      className="card-img rounded-0 img-fluid"
                      src={product.thumbnail}
                      alt={product.title}
                    />
                    <div className="card-img-overlay rounded-0 product-overlay d-flex align-items-center justify-content-center">
                      <ul className="list-unstyled">
                        <li>
                          <span
                            className="btn btn-success text-white"
                            onClick={() => {
                              removeFromFavorit(product.id);
                            }}
                          >
                            <i className="fas fa-heart text-danger" />
                          </span>
                        </li>
                        <li>
                          <NavLink
                            className="btn btn-success text-white mt-2"
                            to={`/productDetails/${product.id}`}
                          >
                            <i className="far fa-eye" />
                          </NavLink>
                        </li>
                        <li>
                          <span
                            className="btn btn-success text-white mt-2"
                            onClick={() => addItem(product)}
                          >
                            <i className="fas fa-cart-plus" />
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="card-body d-flex flex-column align-items-start p-3">
                    <span className="badge bg-success text-white rounded-pill mb-2">
                      {product.category}
                    </span>
                    <NavLink
                      to={`/productDetails/${product.id}`}
                      className="h3 text-decoration-none fw-bold"
                    >
                      {product.title}
                    </NavLink>
                    <h6 className="fw-bold text-success mb-1 mt-2">
                      ${product.price}
                    </h6>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {favorites.length > 0 && (
          <button
            className="btn btn-danger mb-4 "
            onClick={() => {
              setShowModal(true);
            }}
          >
            <i className="fas fa-trash-alt me-2"></i>
            Clear All Favorites
          </button>
        )}
        <ConfirmModal
          show={showModal}
          onClose={() => setShowModal(false)}
          onConfirm={() => {
            clearFavorites();
            setShowModal(false);
          }}
          title='favorites'
        />
      </div>
    </>
  );
}

export default FavoritesProduct;
