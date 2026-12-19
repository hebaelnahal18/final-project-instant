import { Route, Routes } from "react-router";
const HomePage =lazy(()=>import('./Pages/HomePage'));
import TopNavbar from './Layout/TopNavbar'
import Navbar from './Layout/Navbar'
import Footer from './Layout/Footer'
import usePageTitle from './Hooks/usePageTitle'
const NotFoundPage =lazy(()=>import("./Pages/NotFoundPage")) ;
const AboutPage =lazy(()=>import("./Pages/AboutPage")) ;
const ContactPage =lazy(()=>import("./Pages/ContactPage")) ;
const ProductsPage =lazy(()=>import("./Pages/ProductsPage")) ;
const CartPage =lazy(()=>import("./Pages/CartPage"));
const ProductDetails =lazy(()=>import("./Products/ProductsDetailes"));
const FavoritesProduct =lazy(()=>import("./Pages/FavoritesProduct"));

const ReviewPage =lazy(()=>import( "./Pages/ReviewPage"));
const CheckoutPage =lazy(()=>import("./Pages/CheackoutPage")) ;
import { Toaster } from "react-hot-toast";
import { lazy, Suspense } from "react";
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
      <Suspense fallback={
        <>
        <div className="text-center p-5">Loading...</div>
        </>
      }>   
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
      </Suspense>

      <Footer />
    </>
  );
}

export default App;
