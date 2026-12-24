import { NavLink } from "react-router";
import { useProducts } from "../Hooks/ProductsProvider";
import Loading from "../Pages/Loading";
import Error from "../Pages/Error";

function CategoriesOfMonth() {
  const { products, loading, error } = useProducts();

  if (loading) return <Loading />;
  if (error) return <Error error={error} />;

  const categories = [
    ...new Set(products.map((product) => product.category)),
  ].slice(0, 3);
  return (
    <div>
      <section className="container py-5">
        <div className="row text-center pt-3">
          <div className="col-lg-6 m-auto">
            <h1 className="h1">Categories of The Month</h1>
            <p>
              Discover our most popular categories and explore a wide range of
              products. Find everything you need, from fashion and beauty to
              furniture and fragrances, all in one place.
            </p>
          </div>
        </div>
        <div className="row">
          {categories.map((category) => {
            const categoryProducts = products.filter(
              (product) => product.category === category,
            );
            return (
              <div className="col-12 col-md-4 p-5 mt-3" key={category}>
                <NavLink
                  to={`/products?category=${encodeURIComponent(category)}`}
                >
                  <img
                    src={categoryProducts[0].thumbnail}
                    className="rounded-circle img-fluid border"
                    alt={category}
                  />
                </NavLink>
                <h2 className="h5 text-center mt-3 mb-3">
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </h2>
                <p className="text-center">
                  <NavLink
                    className="btn btn-success"
                    to={`/products?category=${encodeURIComponent(category)}`}
                  >
                    Go Shop
                  </NavLink>
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default CategoriesOfMonth;
