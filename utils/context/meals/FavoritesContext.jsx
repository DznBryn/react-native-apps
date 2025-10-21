import { createContext, useState } from "react";

export const FavoritesContext = createContext({
  favorites: [],
  addFavorite: (id) => { },
  removeFavorite: (id) => { },
});

export default function FavoritesContextProvider({ children }) {
  const [favorites, setFavorites] = useState([]);
  const addFavorite = (id) => {
    setFavorites(prevFavorites => [...prevFavorites, id]);
  };
  const removeFavorite = (id) => {
    setFavorites(prevFavorites => prevFavorites.filter((favoriteId) => favoriteId !== id));
  };
  return <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite }}>{children}</FavoritesContext.Provider>;
}