"use client";
import axios from "axios";
import React, { useEffect, useState } from "react";

const Page = () => {
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState("");

  const fetchMessages = async () => {
    try {
      const res = await axios.get(
        "https://swift-cart-premastered-backend-production.up.railway.app/api/messages/all-messages"
      );
      if (!res.data || res.data.length === 0) {
        setError("No Messages Found!");
      } else {
        setMessages(res.data);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch messages");
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 mt-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Contact Form Messages
      </h2>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {messages.map((msg, index) => (
          <div
            key={index}
            className="bg-white rounded-lg p-5 border border-gray-300"
          >
            <p className="text-sm text-gray-600 mb-1">
              From: <span className="font-medium">{msg.name}</span>
            </p>
            <p className="text-sm text-gray-600 mb-1">
              Email:{" "}
              <a
                href={`mailto:${msg.email}`}
                className="text-orange-500 underline"
              >
                {msg.email}
              </a>
            </p>
            <p className="text-sm text-gray-600 mb-2">
              Date: {new Date(msg.createdAt).toLocaleDateString()}
            </p>
            <p className="text-gray-700 text-sm">{msg.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Page;
