"use client";

import { ToastContainer } from "react-toastify";

export default function ContactLayout({ children }) {
  return (
    <>
      <ToastContainer theme="dark" />
      {children}
    </>
  );
}
