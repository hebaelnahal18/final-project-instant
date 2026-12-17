import { NavLink, useParams } from "react-router";
import { useProducts } from "../Hooks/ProductsProvider";
import Loading from "../Pages/Loading";
import Error from "../Pages/Error";

function ProductDetails() {
  const { id } = useParams();
  const { products, loading, error } = useProducts();

  const product = products.find((item) => item.id === Number(id));
  const relatedProducts = product
    ? products.filter(
        (p) => p.category === product.category && p.id !== product.id,
      )
    : [];
  return (
    <div key={id}>
      {loading && <Loading />}
      {error && <Error error={error} />}

      {!loading && !error && !product && (
        <div className="container text-center py-5">
          <h3>Product Not Found</h3>
          <NavLink to="/products" className="btn btn-success mt-3">
            Back to Products
          </NavLink>
        </div>
      )}

      {!loading && !error && product && (
        <>
          <div className="min-vh-100 py-5 px-3 bg-light">
            <div className="container" style={{ maxWidth: "1000px" }}>
              <div className="bg-white rounded-4 shadow overflow-hidden">
                <div className="row g-4 p-4 p-md-5 align-items-center">
                  {/* Product Image */}
                  <div className="col-12 col-md-6 text-center">
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="img-fluid product-details-img"
                    />
                  </div>

                  {/* Product Information */}
                  <div className="col-12 col-md-6">
                    <span className="badge rounded-pill mb-3 px-3 py-2 bg-success">
                      {product.category}
                    </span>

                    <h1 className="h2 fw-bold text-dark mb-3">
                      {product.title}
                    </h1>

                    <p className="text-secondary lh-lg mb-4">
                      {product.description}
                    </p>

                    {/* Rating */}
                    <div className="d-flex align-items-center gap-2 mb-4">
                      <span className="text-warning fs-5">★</span>
                      <span className="fw-bold text-dark">
                        {product.rating}
                      </span>
                      <span className="text-secondary small">
                        Customer Rating
                      </span>
                    </div>

                    {/* Price */}
                    <div className="mb-4">
                      <span className="fs-2 fw-bold text-success">
                        ${product.price}
                      </span>
                    </div>

                    {/* Product Details */}
                    <div className="border-top pt-4">
                      <p className="text-secondary mb-3">
                        <span className="fw-semibold text-dark">Brand:</span>{" "}
                        {product.brand || "Not specified"}
                      </p>

                      <p className="text-secondary mb-3">
                        <span className="fw-semibold text-dark">Stock:</span>{" "}
                        {product.stock} items
                      </p>

                      <p className="text-secondary mb-3">
                        <span className="fw-semibold text-dark">
                          Availability:
                        </span>{" "}
                        {product.availabilityStatus}
                      </p>
                    </div>

                    {/* Back Button */}
                    <NavLink
                      to="/products"
                      className="btn btn-success rounded-pill mt-3 px-4 py-3 fw-semibold"
                    >
                      ← Back to Products
                    </NavLink>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="container py-5">
            <div className="row">
              <h2>Related Products</h2>
              {relatedProducts.length === 0 ? (
                <p className="text-secondary text-center py-4">
                  No related products found.
                </p>
              ) : (
                relatedProducts.map((relatedProduct) => {
                  return (
                    <div
                      className="col-12 col-sm-6 col-md-4 col-lg-3"
                      key={relatedProduct.id}
                    >
                      <div className="card rounded-4 mb-4 product-wap ">
                        <div className="card rounded-0">
                          <img
                            className="card-img rounded-0 img-fluid"
                            src={relatedProduct.thumbnail}
                            alt={relatedProduct.title}
                          />
                        </div>
                        <div className="card-body d-flex flex-column align-items-start p-3">
                          <span className="badge bg-success text-white rounded-pill mb-2">
                            {relatedProduct.category}
                          </span>
                          <NavLink
                            to={`/productDetails/${relatedProduct.id}`}
                            className="h3 text-decoration-none fw-bold"
                          >
                            {relatedProduct.title}
                          </NavLink>
                          <h6 className="fw-bold text-success mb-1 mt-2">
                            ${relatedProduct.price}
                          </h6>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default ProductDetails;
