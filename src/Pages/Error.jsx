import { NavLink } from "react-router";

function Error({ error, onRetry }) {
  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light">

      <div className="text-center p-4">

        <div className="mb-4">
          <i className="fa-solid fa-circle-exclamation text-danger"
             style={{ fontSize: "70px" }}>
          </i>
        </div>

        <h2 className="fw-bold text-dark mb-3">
          Oops! Something Went Wrong
        </h2>

        <p className="text-secondary mb-4">
          {error || "Something went wrong. Please try again later."}
        </p>

        {onRetry && (
          <button
            onClick={onRetry}
            className="btn btn-warning text-white px-4 py-2 rounded-3 fw-semibold"
          >
            <i className="fa-solid fa-rotate-right me-2"></i>
            Try Again
          </button>
        )}
        <NavLink
          to="/"
          className="btn zay-bg text-white px-4 py-2 rounded-3 fw-semibold"
        >
          <i className="fa-solid fa-house me-2"></i>
          Back to Home
        </NavLink>
      </div>
    </div>
  );
}

export default Error;
