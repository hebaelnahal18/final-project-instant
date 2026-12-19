import { useProducts } from "../Hooks/ProductsProvider";
import Loading from "../Pages/Loading";
import Error from "../Pages/Error";
import { NavLink } from "react-router";

function FeaturedProduct() {
  const { products, loading, error } = useProducts();
  const featuredProducts = [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);
  if (loading) {
    return <Loading />;
  }
  if (error) {
    return <Error error={error} />;
  }

  return (
    <div>
      <section className="bg-light">
        <div className="container py-5">
          <div className="row text-center py-3">
            <div className="col-lg-6 m-auto">
              <h1 className="h1">Featured Product</h1>
              <p>
                Our top-rated products, loved by our customers. Pick your
                favorite and add it to your cart today.
              </p>
            </div>
          </div>
          <div className="row">
            {featuredProducts.map((product) => {
              return (
                <div className="col-12 col-md-4 mb-4" key={product.id}>
                  <div className="card h-100">
                    <NavLink to={`/productDetails/${product.id}`}>
                      <img
                        src={product.thumbnail}
                        className="card-img-top"
                        alt={product.title}
                      />
                    </NavLink>
                    <div className="card-body">
                      <ul className="list-unstyled d-flex justify-content-between">
                        <li>
                          {[1, 2, 3, 4, 5].map((star) => (
                            <i
                              key={star}
                              className={`fa fa-star ${
                                star <= Math.round(product.rating)
                                  ? "text-warning"
                                  : "text-muted"
                              }`}
                            />
                          ))}
                          <small className="ms-1 text-muted">
                            ({product.rating})
                          </small>
                        </li>
                        <li className="text-muted text-right">
                          ${product.price.toFixed(2)}
                        </li>
                      </ul>
                      <NavLink
                        to={`/productDetails/${product.id}`}
                        className="h2 text-decoration-none text-dark"
                      >
                        {product.title}
                      </NavLink>
                      <p className="card-text">
                        {product.description.length > 100
                          ? `${product.description.slice(0, 100)}...`
                          : product.description}
                      </p>
                      <p className="text-muted">
                        Reviews ({product.reviews?.length || 0})
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

export default FeaturedProduct;
