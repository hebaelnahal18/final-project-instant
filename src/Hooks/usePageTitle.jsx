import { useEffect } from "react";
import { useLocation } from "react-router";

function usePageTitle() {
  const location = useLocation();
  useEffect(() => {
    const titles = {
      "/": "Zay Shop eCommerce",
      "/products": "Products | Zay Shop eCommerce",
      "/contact": "Contact | Zay Shop eCommerce",
      "/cart": "Shopping Cart | Zay Shop eCommerce",
      "/favorit": "Favorites | Zay Shop eCommerce",
      "/about": "About Us | Zay Shop eCommerce",
      '/review':"Reviews | Zay Shop eCommerce",
      '/checkout':"Checkout | Zay Shop eCommerce",
      
    };
    if (location.pathname.startsWith("/productDetails/")) {
      document.title = "Product Details | Zay Shop eCommerce";
    } else {
      document.title = titles[location.pathname] || "Page Not Found";
    }
  }, [location.pathname]);
}

export default usePageTitle;
