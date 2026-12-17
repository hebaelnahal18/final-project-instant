import { useProducts } from "../Hooks/ProductsProvider";
import Loading from "../Pages/Loading";
import Error from "../Pages/Error";
import { NavLink } from "react-router";
import { useCart } from "react-use-cart";
import { useState } from "react";
import { useFavorites } from "../Hooks/FavoritesProvider";
import toast from "react-hot-toast";
function ProductsPage() {
  const { addItem } = useCart();
  const { products, loading, error } = useProducts();
  const [search, setSearch] = useState("All");
  const [sort, setSort] = useState("Featured");
  const { favorites, toggleFavorite } = useFavorites();
  const handleSort = (event) => {
    setSort(event.target.value);
  };
  const sortedProducts = [...products].sort((a, b) => {
    if (sort === "A to Z") {
      return a.title.localeCompare(b.title);
    }
    if (sort === "Low to High") {
      return a.price - b.price;
    }
    if (sort === "High to Low") {
      return b.price - a.price;
    }

    return 0;
  });
  
  return (
    <>
      {loading && <Loading />}
      {error && <Error error={error} />}
      {!loading && !error && products.length === 0 && (
        <div className="container">
          <div className="text-center py-5 my-5">
            <i className="fa-solid fa-box-open fa-4x text-secondary mb-3"></i>

            <h3 className="fw-bold text-dark mb-2">No Products Found</h3>

            <p className="text-muted mb-0">
              Sorry, we couldn't find any products. Try searching for something
              else.
            </p>
          </div>
        </div>
      )}
      {!loading && !error && (
        <div className="container py-5">
          <div className="col-lg-12">
            <div className="row">
              <div className="col-md-6 d-flex flex-wrap gap-2 align-items-center mb-3">
                {["All", "Beauty", "Fragrances", "Furniture"].map(
                  (category) => (
                    <button
                      key={category}
                      onClick={() => setSearch(category)}
                      className={`btn category-btn ${
                        search === category
                          ? "btn-success"
                          : "btn-outline-success"
                      }`}
                    >
                      {category}
                    </button>
                  ),
                )}
              </div>
              <div className="col-md-6 pb-4">
                <div className="d-flex">
                  <select
                    className="form-control"
                    value={sort}
                    onChange={handleSort}
                  >
                    <option value="Featured">Featured</option>
                    <option value="A to Z">A to Z</option>
                    <option value="Low to High">Price: Low to High</option>
                    <option value="High to Low">Price: High to Low</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="row">
              {sortedProducts.map((product) => {
                if (
                  search !== "All" &&
                  product.category.toLowerCase() !== search.toLowerCase()
                ) {
                  return null;
                }
                return (
                  <div
                    className="col-12 col-sm-6 col-md-4 col-lg-3"
                    key={product.id}
                  >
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
                              <span
                                className="btn btn-success text-white"
                                onClick={() => {
                                  const isFavorite = favorites.some(
                                    (item) => item.id === product.id,
                                  );

                                  toggleFavorite(product);

                                  if (isFavorite) {
                                    toast.error(
                                      "Product removed from Favorites!",
                                    );
                                  } else {
                                    toast.success(
                                      "Product added to Favorites!",
                                    );
                                  }
                                }}
                              >
                                <i
                                  className={
                                    favorites.some(
                                      (item) => item.id === product.id,
                                    )
                                      ? `fas fa-heart text-danger`
                                      : "far fa-heart"
                                  }
                                />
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
                                onClick={() => {
                                  addItem(product);
                                  toast.success("Product added to cart!");
                                }}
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
          </div>
        </div>
      )}
    </>
  );
}
export default ProductsPage;
