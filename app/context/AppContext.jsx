"use client";

import axios from "axios";
import { createContext, useState, useEffect } from "react";

export const AppContext = createContext(null);

const AppContextProvider = ({ children }) => {
  const [searchBarVisible, setSearchBarVisible] = useState(false);
  const [searchData, setSearchData] = useState("");
  const [productsList, setProductsList] = useState([]);

  // Fetch products from API
  const fetchProducts = async () => {
    try {
      const { data } = await axios.get(
        "https://swift-cart-premastered-backend-production.up.railway.app/api/get-products"
      );
      setProductsList(data);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    }
  };

  // Fetch products on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  // Debugging searchBarVisible state
  useEffect(() => {
    console.log("Search Bar Visible:", searchBarVisible);
  }, [searchBarVisible]);

  // Provide context values
  return (
    <AppContext.Provider
      value={{
        searchBarVisible,
        setSearchBarVisible,
        searchData,
        setSearchData,
        productsList,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
