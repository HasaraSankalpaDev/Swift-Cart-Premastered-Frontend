"use client";
import { useState, useContext } from "react";
import Nav from "@/Components/Nav/Nav";
import { toast, ToastContainer } from "react-toastify";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import axios from "axios";
import { AppContext } from "@/app/Context/AppContext";
import Link from "next/link";

const Page = () => {
  const [formData, setFormData] = useState({ uEmail: "", uPass: "" });
  const [showPassword, setShowPassword] = useState(false);
  const { loginUser } = useContext(AppContext);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const togglePassword = () => setShowPassword((prev) => !prev);

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!formData.uEmail.match(emailRegex)) {
      toast.error("Email is not valid");
      return;
    }

    try {
      const response = await axios.post(
        "https://swift-cart-premastered-backend-production.up.railway.app/api/login",
        formData
      );

      if (response.data.message === "Found User") {
        await loginUser(response.data.uId); // fetch user details
        toast.success("Login successful!");
        // window.location.href = "/";
      } else if (response.data.message === "Found Admin") {
        await loginUser(response.data.uId); // still fetch details
        window.location.href = "/Admin";
      } else {
        toast.error("User not found");
      }
    } catch (err) {
      console.error(err);
      toast.error("Login failed");
    }
  };

  return (
    <div>
      <Nav />
      <ToastContainer theme="dark" position="top-right" />
      <div className="flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-2xl w-full bg-white rounded-lg shadow-md mt-24 p-8">
          <h2 className="text-3xl font-semibold text-center mb-6">
            Login <span className="text-orange-500">Now</span>
          </h2>
          <form className="space-y-5" onSubmit={onSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                name="uEmail"
                value={formData.uEmail}
                onChange={onChangeHandler}
                placeholder="Enter your email"
                required
                className="w-full px-4 py-2 border rounded-md focus:ring-1 focus:ring-orange-400"
              />
            </div>

            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                name="uPass"
                value={formData.uPass}
                onChange={onChangeHandler}
                placeholder="Enter your password"
                maxLength={12}
                required
                className="w-full px-4 py-2 border rounded-md focus:ring-1 focus:ring-orange-400 pr-10"
              />
              <div
                className="absolute top-9 right-3 cursor-pointer"
                onClick={togglePassword}
              >
                {showPassword ? (
                  <AiOutlineEyeInvisible size={20} />
                ) : (
                  <AiOutlineEye size={20} />
                )}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 text-white py-2 rounded-md hover:bg-orange-600 transition duration-300"
            >
              Login Now
            </button>
          </form>

          <p className="text-sm text-center text-gray-600 mt-4">
            Don't have an account?{" "}
            <Link href="/register" className="text-orange-500 hover:underline">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Page;
