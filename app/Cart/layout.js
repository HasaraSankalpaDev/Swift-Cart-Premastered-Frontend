"use client";

import { CartProvider } from "@/app/context/CartContext";

export default function CartLayout({ children }) {
  return <CartProvider>{children}</CartProvider>;
}
