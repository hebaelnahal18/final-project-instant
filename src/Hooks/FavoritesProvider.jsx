import { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext();
function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("favorites")) || [];
    } catch (error) {
      console.error("Failed to load favorites:", error);
      return [];
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("favorites", JSON.stringify(favorites));
    } catch (error) {
      console.error("Failed to save favorites:", error);
    }
  }, [favorites]);
  const toggleFavorite = (product) => {
    setFavorites((prev) => {
      const isExist = prev.some((item) => item.id === product.id);
      if (isExist) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  };
  const removeFromFavorit = (id) => {
    setFavorites((prev) =>
      prev.filter((product) => {
        return product.id !== id;
      }),
    );
  };
  const clearFavorites = () => {
    setFavorites([]);
  };
  return (
    <FavoritesContext.Provider
      value={{ favorites, toggleFavorite, removeFromFavorit, clearFavorites }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}
function useFavorites() {
  return useContext(FavoritesContext);
}

export { FavoritesProvider, useFavorites };
