"use client";
import React, { useContext } from "react";
import { AppContext } from "../Context/AppContext";

export default function page() {
  const { user } = useContext(AppContext);
  console.log(user);
  return (
    <div className="flex items-center flex-col justify-center h-screen ">
      <h1 className="text-orange-600 text-9xl font-bold">404</h1>
      <h4 className="text-gray-600 text-4xl">Not Found</h4>
    </div>
  );
}
