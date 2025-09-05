"use client";
import { Poppins } from "next/font/google";
import "./globals.css";

import { CartProvider } from "./context/CartContext";
import AppContextProvider from "./context/AppContext"; // fixed naming

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <AppContextProvider>
          <CartProvider>{children}</CartProvider>
        </AppContextProvider>
      </body>
    </html>
  );
}
