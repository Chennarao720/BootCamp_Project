import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔥 READ TOKEN ON EVERY RENDER
  const token =
    sessionStorage.getItem("token") ||
    localStorage.getItem("token");

  const fetchCart = async () => {
    if (!token) {
      setCart([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(
        "http://localhost:8080/bootcamp/cart",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) throw new Error("Unauthorized");

      const data = await res.json();
      setCart(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch cart", err);
      setCart([]);
    } finally {
      setLoading(false);
    }
  };

  // 🔥 DEPEND ON TOKEN
  useEffect(() => {
    fetchCart();
  }, [token]);   // ✅ THIS LINE FIXES EVERYTHING

  return (
    <CartContext.Provider value={{ cart, setCart, fetchCart, loading }}>
      {children}
    </CartContext.Provider>
  );
};
