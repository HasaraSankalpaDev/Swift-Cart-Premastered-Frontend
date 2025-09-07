"use client";

import AppContextProvider from "@/app/Context/AppContext";

export default function ProductLayout({ children }) {
  return <AppContextProvider>{children}</AppContextProvider>;
}
