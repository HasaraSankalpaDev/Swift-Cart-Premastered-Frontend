"use client";
import { Poppins } from "next/font/google";
import "./globals.css";

import AppContextProvider from "./Context/AppContext"; // fixed naming

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <AppContextProvider>{children}</AppContextProvider>
      </body>
    </html>
  );
}
