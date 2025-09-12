"use client";
import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../Context/AppContext";
import { useRouter } from "next/navigation";
import Nav from "@/Components/Nav/Nav";
import { HiMiniShoppingBag } from "react-icons/hi2";
import { FaCartShopping } from "react-icons/fa6";
import { MdSpaceDashboard } from "react-icons/md";
import { FaTrashAlt } from "react-icons/fa";
import { IoIosLogIn } from "react-icons/io";
import axios from "axios";

const Page = () => {
  const { user, logoutUser, deleteHandler } = useContext(AppContext);
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  const logOutHandler = () => {
    logoutUser();
    alert("Are you want to logout?");
    setTimeout(() => {
      router.push("/");
    }, 1000);
  };

  useEffect(() => {
    if (user === null) {
      return;
    }

    if (!user) {
      router.replace("/404");
    } else {
      setChecking(false);
    }
  }, [user, router]);

  console.log(user);

  if (checking) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-medium">
        User Authenticating...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Nav />
      <div className="mt-4 w-full">
        <div className="max-w-3xl mx-auto px-6 sm:px-8 lg:px-12 py-8 bg-white rounded-lg shadow-md">
          <div className="mb-8">
            <h2 className="text-4xl font-medium text-center">
              Hello! {user.uName}
            </h2>
          </div>

          {/* Main Links */}
          <div className="space-y-4">
            <a
              href="/Shop"
              className="flex items-center justify-center gap-2 border border-gray-500 rounded-lg py-3 w-full 
                         hover:border-orange-600 hover:bg-amber-600 hover:text-white
                         transition-all duration-200"
            >
              <HiMiniShoppingBag className="text-xl" />
              <span className="text-lg font-medium">Shop Now</span>
            </a>

            <a
              href="/Cart"
              className="flex items-center justify-center gap-2 border border-gray-500 rounded-lg py-3 w-full
                         hover:border-orange-600 hover:bg-amber-600 hover:text-white
                         transition-all duration-200"
            >
              <FaCartShopping className="text-xl" />
              <span className="text-lg font-medium">Your Cart</span>
            </a>

            {user && user.uType === "Admin" && (
              <a
                href="/Admin"
                className="flex items-center justify-center gap-2 border border-gray-500 rounded-lg py-3 w-full
                           hover:border-orange-600 hover:bg-amber-600 hover:text-white
                           transition-all duration-200"
              >
                <MdSpaceDashboard className="text-xl" />
                <span className="text-lg font-medium">Dashboard</span>
              </a>
            )}
          </div>

          <h5 className="text-center mt-8 mb-4 font-semibold">
            - Account Actions -
          </h5>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={logOutHandler}
              className="flex-1 cursor-pointer flex items-center justify-center gap-2 py-3 bg-amber-600 text-white rounded-lg
                         hover:border-orange-600 hover:bg-amber-700 transition-all duration-200"
            >
              <IoIosLogIn className="text-xl" />
              <span className="text-lg font-medium">Log Out</span>
            </button>

            <button
              onClick={deleteHandler}
              className="flex-1 cursor-pointer flex items-center justify-center gap-2 py-3 border border-gray-500 rounded-lg text-gray-700
                         hover:border-red-600 hover:bg-red-600 hover:text-white transition-all duration-200"
            >
              <FaTrashAlt className="text-xl" />
              <span className="text-lg font-medium">Delete Account</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
