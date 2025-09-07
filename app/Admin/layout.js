"use client";

import AdminNav from "@/Components/AdminNav/AdminNav";
import Footer from "@/Components/Footer/Footer";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AppContextProvider, { AppContext } from "../Context/AppContext"; // make sure path is correct
import ProtectedRoute from "@/Components/ProtectedRoute/ProtectedRoute";
import { useContext, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminLayout({ children }) {
  return (
    <AppContextProvider>
      <ProtectedRoute adminOnly={true}>
        <div className="flex min-h-screen">
          <AdminNav />

          <div className="flex flex-col w-full">
            <div className="flex-1 px-8  mt-20">{children}</div>

            <Footer />
          </div>
        </div>

        <ToastContainer theme="dark" />
      </ProtectedRoute>
    </AppContextProvider>
  );
}
