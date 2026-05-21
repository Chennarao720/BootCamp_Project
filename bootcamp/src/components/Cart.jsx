import { useContext, useEffect, useState } from "react";
import { CartContext } from "./CartContext";
import { toast } from "react-toastify";
import { loadRazorpayScript } from "../utils/razorpay";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cart, setCart, loading } = useContext(CartContext);
  const token = sessionStorage.getItem("token");
  const navigate = useNavigate();
  

  // ➕ increment
  const increment = async (id) => {
    await fetch(`http://localhost:8080/bootcamp/cart/increment/${id}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });

    setCart((prev) =>
      prev.map((i) =>
        i.courseId === id ? { ...i, quantity: i.quantity + 1 } : i
      )
    );
  };

  // ➖ decrement
  const decrement = async (id, quantity) => {
    if (quantity <= 1) return;

    await fetch(`http://localhost:8080/bootcamp/cart/decrement/${id}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });

    setCart((prev) =>
      prev.map((i) =>
        i.courseId === id ? { ...i, quantity: i.quantity - 1 } : i
      )
    );
  };

  // ❌ remove
  const removeFromCart = async (id) => {
    await fetch(`http://localhost:8080/bootcamp/cart/remove/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    setCart((prev) => prev.filter((i) => i.courseId !== id));
    toast.success("Removed from cart");
  };

  // 💳 Razorpay
  const loadRazorpay = async () => {
    const loaded = await loadRazorpayScript(
      "https://checkout.razorpay.com/v1/checkout.js"
    );
    if (!loaded) return toast.error("Razorpay failed");

    const res = await fetch(
      "http://localhost:8080/bootcamp/order/razorpay",
      {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    const data = await res.json();

    const options = {
      key: data.key,
      amount: data.amount * 100,
      currency: "INR",
      name: "BootCamp",
      order_id: data.razorpayOrderId,
      handler: async () => {
        await verifyPayment(data.orderId);
      },
    };

    new window.Razorpay(options).open();
  };

  const verifyPayment = async (orderId) => {
    await fetch("http://localhost:8080/bootcamp/payment/verify", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ orderId }),
    });

    toast.success("Payment successful");
    setCart([]);
    navigate("/watchlist");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-10 w-10 animate-spin border-4 border-green-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <section className="min-h-screen bg-gray-100 pb-28 px-8 pt-8">
      <h1 className="text-2xl font-semibold mb-6 text-gray-800">
        Shopping Cart
      </h1>

      {/* TABLE HEADER */}
      <div className="grid grid-cols-5 bg-gray-200 px-4 py-3 rounded-md text-sm font-semibold text-gray-600">
        <div className="col-span-2">Course</div>
        {/* <div className="text-center">Quantity</div> */}
        <div className="text-right ">Price</div>
        <div className="text-center">Action</div>
      </div>

      {/* CART ROWS */}
      {cart.map((item) => (
        <div
          key={item.courseId}
          className="grid grid-cols-5 bg-white px-4 py-4 mt-2 rounded-md text-sm items-center shadow-sm"
        >
          <div className="col-span-2">
            <p className="font-medium text-gray-800">{item.title}</p>
            <p className="text-xs text-gray-500">₹{item.price}</p>
          </div>

          <div className="flex justify-center items-center gap-3">
            <button
              onClick={() => decrement(item.courseId, item.quantity)}
              className="px-2 border rounded"
            >
              −
            </button>
            <span>{item.quantity}</span>
            <button
              onClick={() => increment(item.courseId)}
              className="px-2 border rounded"
            >
              +
            </button>
          </div>

          <div className="text-right font-medium">
            ₹{item.price * item.quantity}
          </div>

          <div className="text-center">
            <button
              onClick={() => removeFromCart(item.courseId)}
              className="text-red-500 hover:underline text-sm"
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      {/* FIXED BOTTOM BAR */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 w-full bg-white border-t shadow-lg">
          <div className="max-w-6xl mx-auto px-8 py-4 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Total Payable</p>
              <p className="text-xl font-semibold text-gray-800">
                ₹{total}
              </p>
            </div>

            <button
              onClick={loadRazorpay}
              className="
                px-8 py-3
                bg-green-600 text-white
                rounded-md
                hover:bg-green-700
                transition
              "
            >
              Proceed to Pay
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Cart;
