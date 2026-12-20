import { useNavigate } from "react-router";
import BackButton from "../Components/BackButton";
function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light">
      <div className="text-center">
        <h1 className="display-1 fw-bold zay-text">404</h1>

        <h2 className="fw-bold text-dark mb-3">Page Not Found!</h2>

        <p className="text-secondary mb-4">
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>

     
          <BackButton title="Home" onClick={() => navigate("/", { replace: true })}/>

      </div>
    </div>
  );
}

export default NotFoundPage;
