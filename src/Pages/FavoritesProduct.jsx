import { NavLink } from "react-router";
import { useFavorites } from "../Hooks/FavoritesProvider";
import { useState } from "react";
import ConfirmModal from "../Components/ConfirmModel";
import ProductsCard from "../Components/ProductsCard";

function FavoritesProduct() {
  const [showModal, setShowModal] = useState(false);
  const { favorites, clearFavorites } = useFavorites();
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
<ProductsCard product={product}/>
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
