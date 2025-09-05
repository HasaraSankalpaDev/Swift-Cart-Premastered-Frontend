"use client";

import AppContextProvider from "@/app/context/AppContext";
import { CartProvider } from "@/app/context/CartContext";

export default function ProductLayout({ children }) {
  return (
    <AppContextProvider>
      <CartProvider>{children}</CartProvider>
    </AppContextProvider>
  );
}
