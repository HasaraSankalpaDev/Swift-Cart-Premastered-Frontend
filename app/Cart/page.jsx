"use client";

import React from "react";
import { useCart } from "@/app/context/CartContext"; // Using custom hook
import Nav from "@/Components/Nav/Nav";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const CartPage = () => {
  const {
    cartItems,
    removeFromCart,
    clearCart,
    decreaseQuantity,
    increaseQuantity,
  } = useCart();

  // Calculate total price
  const totalPrice = cartItems.reduce((acc, item) => {
    const price = item.discountedPrice ?? item.originalPrice ?? 0;
    return acc + price * item.quantity;
  }, 0);

  return (
    <div>
      <Nav />
      <ToastContainer theme="dark" />

      <div className="max-w-7xl mx-auto px-8 sm:px-8 lg:px-12 mt-6">
        <h3 className="text-3xl font-medium mb-6">Your Cart</h3>

        {cartItems.length > 0 ? (
          <>
            <div className="space-y-4">
              {cartItems.map((item, index) => (
                <div
                  key={item._id}
                  className="bg-gray-100 border border-gray-300 rounded-md p-4 flex items-center justify-between gap-4"
                >
                  <span className="font-bold">#{index + 1}</span>

                  <div className="flex items-center gap-4 w-1/3">
                    <img
                      src={
                        item.image_1
                          ? `https://swift-cart-premastered-backend-production.up.railway.app/uploads/${item.image_1}`
                          : "/placeholder.png"
                      }
                      alt={item.productName}
                      className="w-20 h-20 object-cover rounded-md"
                    />
                    <span className="font-semibold">{item.productName}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => decreaseQuantity(item._id)}
                      className="px-3 rounded text-gray-600 font-bold text-lg cursor-pointer"
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => increaseQuantity(item._id)}
                      className="px-3 rounded text-gray-600 font-bold text-lg cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  <span className="font-semibold">
                    Rs{" "}
                    {new Intl.NumberFormat("en-US").format(
                      (item.discountedPrice ?? item.originalPrice ?? 0) *
                        item.quantity
                    )}
                  </span>

                  <button
                    onClick={() => {
                      removeFromCart(item._id);
                      toast.success("Item removed from cart");
                    }}
                    className="bg-red-600 text-white px-3 py-1 rounded cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* Total Price & Clear Cart */}
            <div className="mt-6 flex flex-col md:flex-row justify-between items-center gap-4">
              <span className="text-xl font-bold">
                Total: Rs {new Intl.NumberFormat("en-US").format(totalPrice)}
              </span>

              <button
                onClick={() => {
                  clearCart();
                  toast.success("Cart cleared");
                }}
                className="bg-black text-white px-4 py-2 rounded"
              >
                Clear Cart
              </button>
            </div>
          </>
        ) : (
          <p className="mt-8 text-gray-600">No items in your cart.</p>
        )}
      </div>
    </div>
  );
};

export default CartPage;
