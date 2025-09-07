"use client";
import React, { useContext } from "react";
import { AppContext } from "@/app/Context/AppContext";
import Nav from "@/Components/Nav/Nav";
import Footer from "@/Components/Footer/Footer";
import { IoMdClose } from "react-icons/io";
const CartPage = () => {
  const { cart, removeFromCart, clearCart } = useContext(AppContext);

  // Calculate total
  const totalPrice = cart.reduce((acc, item) => {
    const price = item.discountedPrice || item.originalPrice;
    return acc + price * item.quantity;
  }, 0);

  console.log("Cart Items:", cart);

  if (cart.length === 0) {
    return (
      <div>
        <Nav />
        <div className="text-center mt-20 text-lg">Your cart is empty.</div>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Nav />
      <div className="max-w-4xl mx-auto p-8">
        <h1 className="text-3xl font-bold mb-6 ">Your Cart</h1>
        {cart.map((item) => (
          <div
            key={item._id}
            className="flex justify-between items-center mb-4 px-4 border rounded-lg"
          >
            <img
              src={`https://swift-cart-premastered-backend-production.up.railway.app/uploads/${item.image_1}`}
              alt={item.image_1}
              className="w-24 h-24 object-cover"
            />
            <div>
              <h2 className="text-lg font-semibold">
                {item.productName.length > 30
                  ? item.productName.slice(0, 30) + "..."
                  : item.productName}
              </h2>

              <p>
                Price: Rs.
                {item.discountedPrice.toLocaleString("en-LK") ||
                  item.originalPrice.toLocaleString("en-LK")}
                .00 x {item.quantity}
              </p>
            </div>
            <button onClick={() => removeFromCart(item._id)}>
              <IoMdClose className="text-2xl cursor-pointer" />
            </button>
          </div>
        ))}

        <div className="flex justify-between items-center mt-6 p-4 border-t border-gray-300">
          <span className="text-xl font-bold">
            Total: Rs.{totalPrice.toLocaleString("en-LK")}.00
          </span>
          <div className="flex gap-4">
            <button
              onClick={clearCart}
              className="bg-orange-600 cursor-pointer text-white px-4 py-2 rounded hover:bg-orange-700 transition"
            >
              Clear Cart
            </button>
            <button className="bg-black cursor-pointer text-white px-4 py-2 rounded  transition">
              Checkout
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CartPage;
