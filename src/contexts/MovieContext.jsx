import { createContext, useState, useEffect, useContext } from "react";

const MovieContext = createContext();
export const useMovieContext = () => useContext(MovieContext);
const STORAGE_KEY = "favorites";

export const MovieProvider = ({ children }) => {
  // Lazy initializer: read localStorage synchronously on first render
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      console.log("[MovieProvider] lazy init - stored:", stored);
      return stored ? JSON.parse(stored) : [];
    } catch (err) {
      console.error("[MovieProvider] parse error, clearing key:", err);
      localStorage.removeItem(STORAGE_KEY);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
      console.log("[MovieProvider] saved favorites:", favorites);
    } catch (err) {
      console.error("[MovieProvider] failed to save:", err);
    }
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addToFavorites = (movie) => {
    setFavorites((prev) => [...prev, movie]);
  };

  const removeFromFavorites = (movieId) => {
    setFavorites((prev) => prev.filter((movie) => movie.id !== movieId));
  };
  const isFavorites = (movieId) => {
    return favorites.some((movie) => movie.id === movieId);
  };

  const value = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorites,
  };

  return (
    <MovieContext.Provider value={value}>{children}</MovieContext.Provider>
  );
};
