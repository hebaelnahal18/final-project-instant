import { NavLink } from "react-router";
import { useFavorites } from "../Hooks/FavoritesProvider";
import toast from "react-hot-toast";
import { useCart } from "react-use-cart";

function ProductsCard({ product }) {
  const { favorites, toggleFavorite } = useFavorites();
  const { addItem } = useCart();
    const isFavorite = favorites.some(
    (item) => item.id === product.id,
  );
  return (

      <div className="card rounded-4 mb-4 product-wap ">
        <div className="card rounded-0">
          <img
            className="card-img rounded-0 img-fluid"
            src={product.thumbnail}
            alt={product.title}
          />
          <div className="card-img-overlay rounded-0 product-overlay d-flex align-items-center justify-content-center">
            <ul className="list-unstyled">
              <li>
                <button
                  className="btn btn-success text-white"
                  onClick={() => {
                    toggleFavorite(product);

                    if (isFavorite) {
                      toast.error("Product removed from Favorites!");
                    } else {
                      toast.success("Product added to Favorites!");
                    }
                  }}
                >
                  <i
                    className={
                      isFavorite
                        ? `fas fa-heart text-danger`
                        : "far fa-heart"
                    }
                  />
                </button>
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
                <button
                  className="btn btn-success text-white mt-2"
                  onClick={() => {
                    addItem(product);
                    toast.success("Product added to cart!");
                  }}
                >
                  <i className="fas fa-cart-plus" />
                </button>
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
          <h6 className="fw-bold text-success mb-1 mt-2">${product.price}</h6>
        </div>
      </div>

  );
}

export default ProductsCard;
