import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router";
import { CartProvider } from "react-use-cart";
import { ProductsProvider } from "./Hooks/ProductsProvider.jsx";
import ScrollToTop from "react-scroll-to-top";
import { FavoritesProvider } from "./Hooks/FavoritesProvider.jsx";
import "@fortawesome/fontawesome-free/css/all.min.css";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <CartProvider>
        <FavoritesProvider>

        <ProductsProvider>
          <App />
          <ScrollToTop
            smooth
            color="#ffffff" // لون السهم / الأيقونة
            className="my-scroll-btn"
            style={{
              backgroundColor: "#59ab6e", // لون خلفية الزر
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
