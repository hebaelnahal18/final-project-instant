
import { useProducts } from "../Hooks/ProductsProvider";
import Loading from "../Pages/Loading";
import Error from "../Pages/Error";
import { useState } from "react";
import ProductsCard from "../Components/ProductsCard";
import ReactPaginateModule from "react-paginate";
const ReactPaginate = ReactPaginateModule.default || ReactPaginateModule;

function ProductsPage() {
  const { products, loading, error } = useProducts();

  const [search, setSearch] = useState("All");
  const [sort, setSort] = useState("Featured");
  const [currentPage, setCurrentPage] = useState(0);

  const productsPerPage = 8;

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  // Category Filter
  const filteredProducts = products.filter((product) => {
    return (
      search === "All" ||
      product.category.toLowerCase() === search.toLowerCase()
    );
  });

  // Sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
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

  // Pagination
  const offset = currentPage * productsPerPage;

  const currentProducts = sortedProducts.slice(
    offset,
    offset + productsPerPage
  );

  const pageCount = Math.ceil(
    sortedProducts.length / productsPerPage
  );

  const handlePageClick = (event) => {
    setCurrentPage(event.selected);
  };

  const handleCategory = (category) => {
    setSearch(category);
    setCurrentPage(0);
  };

  const handleSort = (event) => {
    setSort(event.target.value);
    setCurrentPage(0);
  };

  return (
    <>
      {loading && <Loading />}
      {error && <Error error={error} />}

      {!loading && !error && products.length === 0 && (
        <div className="container">
          <div className="text-center py-5 my-5">
            <i className="fa-solid fa-box-open fa-4x text-secondary mb-3"></i>
            <h3 className="fw-bold text-dark mb-2">
              No Products Found
            </h3>
            <p className="text-muted mb-0">
              Sorry, we couldn't find any products.
            </p>
          </div>
        </div>
      )}

      {!loading && !error && products.length > 0 && (
        <div className="container py-5">
          <div className="col-lg-12">
            <div className="row">

              {/* Categories */}
              <div className="col-md-6 d-flex flex-wrap gap-2 align-items-center mb-3">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => handleCategory(category)}
                    className={`btn category-btn ${
                      search === category
                        ? "btn-success"
                        : "btn-outline-success"
                    }`}
                  >
                    {category.charAt(0).toUpperCase() +
                      category.slice(1)}
                  </button>
                ))}
              </div>

              {/* Sorting */}
              <div className="col-md-6 pb-4">
                <select
                  className="form-control"
                  value={sort}
                  onChange={handleSort}
                >
                  <option value="Featured">Featured</option>
                  <option value="A to Z">A to Z</option>
                  <option value="Low to High">
                    Price: Low to High
                  </option>
                  <option value="High to Low">
                    Price: High to Low
                  </option>
                </select>
              </div>
            </div>

            {/* Products */}
            <div className="row">
              {currentProducts.length === 0 ? (
                <p className="text-center text-secondary py-5">
                  No products found in this category.
                </p>
              ) : (
                currentProducts.map((product) => (
                  <div
                    className="col-12 col-sm-6 col-md-4 col-lg-3"
                    key={product.id}
                  >
                    <ProductsCard product={product} />
                  </div>
                ))
              )}
            </div>

            {/* Pagination */}
            {pageCount > 1 && (
              <ReactPaginate
                previousLabel="Previous"
                nextLabel="Next"
                breakLabel="..."
                pageCount={pageCount}
                onPageChange={handlePageClick}
                containerClassName="pagination justify-content-center gap-2 mt-4"
                pageClassName="page-item"
                pageLinkClassName="page-link rounded-3"
                previousClassName="page-item"
                previousLinkClassName="page-link rounded-3"
                nextClassName="page-item"
                nextLinkClassName="page-link rounded-3"
                breakClassName="page-item"
                breakLinkClassName="page-link"
                activeClassName="active"
                forcePage={currentPage}
              />
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default ProductsPage;
