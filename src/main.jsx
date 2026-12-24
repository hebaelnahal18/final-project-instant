import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router";
import { CartProvider } from "react-use-cart";
import { ProductsProvider } from "./Hooks/ProductsProvider.jsx";
import ScrollButton from "react-scroll-to-top";
import { FavoritesProvider } from "./Hooks/FavoritesProvider.jsx";
import "@fortawesome/fontawesome-free/css/all.min.css";
import ScrollToTop from "./Components/ScrollToTop.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <CartProvider>
        <FavoritesProvider>
          <ProductsProvider>
            <ScrollToTop />
            <App />
            <ScrollButton
              smooth
              color="#ffffff"
              className="my-scroll-btn zay-bg "
              style={{
                borderRadius: "50%",
                width: "40px",
                height: "40px",
              }}
            />
          </ProductsProvider>
        </FavoritesProvider>
      </CartProvider>
    </BrowserRouter>
  </StrictMode>,
);
