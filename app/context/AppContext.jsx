"use client";

import axios from "axios";
import { createContext, useState, useEffect } from "react";

export const AppContext = createContext(null);

const AppContextProvider = ({ children }) => {
  const [productsList, setProductsList] = useState([]);
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [searchBarVisible, setSearchBarVisible] = useState(false);
  const [searchData, setSearchData] = useState();

  useEffect(() => {
    console.log("Search Bar Visible:", searchBarVisible);
  }, [searchBarVisible]);
  // Load cart & user from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) setCart(JSON.parse(savedCart));

    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        "https://swift-cart-premastered-backend-production.up.railway.app/api/get-products"
      );
      setProductsList(response.data);
    } catch (err) {
      console.error("Failed to fetch products:", err);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, []);

  // Save cart & user to localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item._id === product._id);
      if (existing) {
        return prevCart.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) =>
    setCart((prev) => prev.filter((item) => item._id !== id));
  const clearCart = () => setCart([]);

  // Login user by uId (fetch user details)
  const loginUser = async (uId) => {
    try {
      const response = await axios.get(
        `https://swift-cart-premastered-backend-production.up.railway.app/api/get-user/${uId}`
      );

      // Make sure we actually store a full user object
      setUser(response.data);
      localStorage.setItem("user", JSON.stringify(response.data));
    } catch (err) {
      console.error("Failed to fetch user info:", err);
    }
  };

  const logoutUser = () => setUser(null);

  return (
    <AppContext.Provider
      value={{
        productsList,
        setProductsList,
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        user,
        loginUser,
        logoutUser,
        searchBarVisible,
        setSearchBarVisible,
        searchData,
        setSearchData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
