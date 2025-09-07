"use client";

import AdminNav from "@/Components/AdminNav/AdminNav";
import Footer from "@/Components/Footer/Footer";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AppContextProvider from "../Context/AppContext"; // make sure path is correct

export default function AdminLayout({ children }) {
  return (
    <AppContextProvider>
      <div className="flex min-h-screen">
        <AdminNav />

        <div className="flex flex-col w-full">
          <div className="flex items-center justify-between w-full py-5 px-12 bg-gray-300 max-h-[60px]">
            <h3 className="font-medium">Admin Panel</h3>
          </div>

          <div className="flex-1 px-8 mt-5 overflow-y-auto">{children}</div>

          <Footer />
        </div>
      </div>

      <ToastContainer theme="dark" />
    </AppContextProvider>
  );
}
