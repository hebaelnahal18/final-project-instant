
import { NavLink } from 'react-router'

function NotFoundPage() {
  return (
    <>
         <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light">
      <div className="text-center">

        <h1 className="display-1 fw-bold text-warning">
          404
        </h1>

        <h2 className="fw-bold text-dark mb-3">
          Page Not Found!
        </h2>

        <p className="text-secondary mb-4">
          Sorry, the page you are looking for doesn't exist
          or has been moved.
        </p>

        <NavLink
          to="/"
          className="btn btn-warning text-white px-4 py-2 rounded-3 fw-semibold"
        >
          <i className="fa-solid fa-house me-2"></i>
          Back to Home
        </NavLink>

      </div>
    </div> 
    </>
  )
}

export default NotFoundPage
