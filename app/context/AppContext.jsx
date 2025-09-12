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

  const loginUser = async (uId) => {
    try {
      const response = await axios.get(
        `https://swift-cart-premastered-backend-production.up.railway.app/api/get-user/${uId}`
      );
      setUser(response.data);
      localStorage.setItem("user", JSON.stringify(response.data));
    } catch (err) {
      console.error("Failed to fetch user info:", err);
    }
  };

  const deleteHandler = async () => {
    try {
      const res = await axios.delete(
        `https://swift-cart-premastered-backend-production.up.railway.app/api/user/${user._id}`
      );
      if (res.data.message === "User deleted successfully") {
        alert("Your account was deleted successfully");
        setUser(null);
        router.replace("/");
      } else {
        alert(res.data.message || "Failed to delete account");
      }
    } catch (err) {
      alert(
        "Failed to delete account: " +
          (err.response?.data?.message || err.message)
      );
    }
  };

  const logoutUser = () => {
    setUser(null);
    setCart(null);
  };

  useEffect(() => {
    console.log("Search Bar Visible:", searchBarVisible);
  }, [searchBarVisible]);

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) setCart(JSON.parse(savedCart));

    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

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

  useEffect(() => {
    fetchProducts();
  }, []);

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
        deleteHandler,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
