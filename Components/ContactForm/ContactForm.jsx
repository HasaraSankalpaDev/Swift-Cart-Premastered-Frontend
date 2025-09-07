"use client";
import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const ContactForm = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("All fields are required");
      return;
    }
    try {
      const res = await axios.post(
        "https://swift-cart-premastered-backend-production.up.railway.app/api/messages/send-message",
        form
      );
      toast.success("Message Sended Successfully");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to send message");
    }
  };

  return (
    <div className="mt-8 w-full mx-auto p-4 bg-white shadow rounded">
      <h2 className="text-3xl font-medium">
        Contact <span className="text-orange-500">Us</span>
      </h2>
      <form className="mt-6" onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="name" className="text-md font-medium">
            Name
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            id="name"
            className="w-full p-2 border rounded outline-none focus:ring-1 focus:ring-orange-400 mt-2"
            placeholder="Enter Your Name"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="email" className="text-md font-medium">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            id="email"
            className="w-full p-2 border rounded outline-none focus:ring-1 focus:ring-orange-400 mt-2"
            placeholder="Enter Your Email Address"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="message" className="text-md font-medium">
            Message
          </label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            id="message"
            rows={5}
            className="w-full p-2 border rounded outline-none focus:ring-1 focus:ring-orange-400 mt-2"
            placeholder="Enter Your Message"
          />
        </div>

        <button
          type="submit"
          className="w-full cursor-pointer bg-orange-500 py-2 rounded text-white hover:bg-orange-600 transition duration-300"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
