import { useProducts } from "../Hooks/ProductsProvider";
import Error from "./Error";
import Loading from "./Loading";

function ReviewPage() {
  const { products, loading, error } = useProducts();
  const allReviews = products
    .filter((product) => product.reviews?.length > 0)
    .map((product) => ({
      ...product.reviews[0],
      productTitle: product.title,
      productImage: product.thumbnail,
      productId: product.id,
    }));
  if (loading) return <Loading />;
  if (error) return <Error error={error}/>;

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">Customer Reviews</h2>

      <div className="row g-4">
        {allReviews.map((review, index) => (
          <div
            className="col-md-6 col-lg-4"
            key={`${review.productId}-${index}`}
          >
            <div className="card h-100 shadow-sm border-0 rounded-4 p-3">
              <div className="d-flex align-items-center gap-3 mb-3">
                <img
                  src={review.productImage}
                  alt={review.productTitle}
                  width="55"
                  height="55"
                  style={{ objectFit: "contain" }}
                />

                <div>
                  <h6 className="mb-1">{review.reviewerName}</h6>
                  <small className="text-muted">{review.productTitle}</small>
                </div>
              </div>

              <div className="text-warning mb-2">
                {"★".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </div>

              <p className="text-muted">{review.comment}</p>

              <small className="text-secondary mt-auto">
                {new Date(review.date).toLocaleDateString()}
              </small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ReviewPage;
