import { NavLink } from "react-router";

function BackButton({ title }) {
  return (
    <div>
      <NavLink
        to={title=='Home'?'/': `/${title.toLowerCase()}`}
        className="btn btn-link w-100 mt-2 zay-text"
      >
        {title == "Home" ? (
          <i className="fas fa-shopping-bag me-2"></i>
        ) : (
          <>← </>
        )}
        Back to {title}
      </NavLink>
    </div>
  );
}

export default BackButton;
