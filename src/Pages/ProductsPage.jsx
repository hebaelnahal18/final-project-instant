import { useProducts } from "../Hooks/ProductsProvider";
import Loading from "../Pages/Loading";
import Error from "../Pages/Error";
import { useState } from "react";
import ProductsCard from "../Components/ProductsCard";
function ProductsPage() {
  const { products, loading, error } = useProducts();
  const [search, setSearch] = useState("All");
  const [sort, setSort] = useState("Featured");
const categories = [
  "All",
  ...new Set(products.map((product) => product.category)),
]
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
                {categories.map(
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
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </button>
                  )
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
                    <ProductsCard product={product} />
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
