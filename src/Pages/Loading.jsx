
function Loading() {
  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light">

      <div className="text-center">

        <div
          className="spinner-border text-warning mb-4"
          style={{ width: "4rem", height: "4rem" }}
          role="status"
        >
          <span className="visually-hidden">Loading...</span>
        </div>

        <h3 className="fw-bold text-dark">
          Loading...
        </h3>

        <p className="text-secondary mt-2">
          Please wait while we prepare everything for you.
        </p>

      </div>

    </div>
  );
}

export default Loading;
