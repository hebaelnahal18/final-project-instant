import { Route, Routes } from "react-router";
import HomePage from "./Pages/HomePage";
import TopNavbar from "./Layout/TopNavbar";
import Navbar from "./Layout/Navbar";
import Footer from "./Layout/Footer";
import NotFoundPage from "./Pages/NotFoundPage";
import AboutPage from "./Pages/AboutPage";
import ContactPage from "./Pages/ContactPage";
import ProductsPage from "./Pages/ProductsPage";
import CartPage from "./Pages/CartPage";
import ProductDetails from "./Products/ProductsDetailes";
import FavoritesProduct from "./Pages/FavoritesProduct";
import { Toaster } from "react-hot-toast";
import usePageTitle from "./Hooks/usePageTitle";
import ReviewPage from "./Pages/ReviewPage";
import CheckoutPage from "./Pages/CheackoutPage";
function App() {
  usePageTitle();
  return (
    <>
      <TopNavbar />
      <Navbar />

      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
        }}
      />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/review" element={<ReviewPage />} />
        <Route path="/productDetails/:id" element={<ProductDetails />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/favorit" element={<FavoritesProduct />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
