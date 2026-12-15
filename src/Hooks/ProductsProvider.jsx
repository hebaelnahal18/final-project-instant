import { useContext, createContext, useState, useEffect } from "react";
import axiosAPI from "../Data/axios";
const productContextApi = createContext();
function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await axiosAPI.get("/products");
        // console.log("API Response:", response.data);
// console.log("Products Array:", response.data.products);
        setProducts(response.data.products);
      } catch (error) {
        setError(error.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };
    getProducts();
  }, []);

  return (
    <productContextApi.Provider value={{ products, loading, error }}>
      {children}
    </productContextApi.Provider>
  );
}
function useProducts() {
  return useContext(productContextApi);
}
export { ProductsProvider, useProducts };

