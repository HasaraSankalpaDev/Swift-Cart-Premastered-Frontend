"use client";
import React, { useContext } from "react";
import { AppContext } from "@/app/Context/AppContext";

const Cart = () => {
  const { cart, removeFromCart, clearCart } = useContext(AppContext);

  if (cart.length === 0) return <p>Your cart is empty.</p>;

  return (
    <div className="p-4 max-w-md mx-auto">
      {cart.map((item) => (
        <div key={item._id} className="flex justify-between mb-2">
          <span>
            {item.productName} x {item.quantity}
          </span>
          <button
            onClick={() => removeFromCart(item._id)}
            className="text-red-500 font-semibold"
          >
            Remove
          </button>
        </div>
      ))}
      <button
        onClick={clearCart}
        className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
      >
        Clear Cart
      </button>
    </div>
  );
};

export default Cart;
