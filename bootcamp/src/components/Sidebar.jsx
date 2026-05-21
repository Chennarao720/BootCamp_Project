import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { mycontext } from "./GlobalContext";
import { CartContext } from "./CartContext";

const Sidebar = () => {
  // const { role } = useContext(mycontext);  
  let role=localStorage.getItem("role")
  console.log(role);
  console.log(localStorage.getItem("token"));
  
  const { cart = [] } = useContext(CartContext);

  // ✅ total cart count (sum of quantities)
  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const baseStyle =
    "flex items-center gap-3 px-4 py-3 mx-2 my-1 rounded-lg text-sm font-medium transition-all duration-300 ease-in-out";

  const inactiveStyle =
    "text-gray-200 hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-600 hover:text-white hover:translate-x-2";

  const activeStyle =
    "text-white font-semibold bg-gradient-to-r from-emerald-500 to-green-600 shadow-md";

  return (
    <section className="flex flex-col w-48  bg-[#3A4245]  shadow-lg">
      
      <NavLink
        to="allbootcamp"
        className={({ isActive }) =>
          `${baseStyle} ${isActive ? activeStyle : inactiveStyle}`
        }
      >
        📚 All BootCamp
      </NavLink>

      {role === "admin" && (
        <NavLink
          to="CreateBootcamp"
          className={({ isActive }) =>
            `${baseStyle} ${isActive ? activeStyle : inactiveStyle}`
          }
        >
          ➕ Create BootCamp
        </NavLink>
      )}

      <NavLink
        to="/layout/:bootcampId/courses"
        className={({ isActive }) =>
          `${baseStyle} ${isActive ? activeStyle : inactiveStyle}`
        }
      >
        🎓 All Courses
      </NavLink>

      {/* 🛒 CART */}

      {role=="user"&&
      <NavLink
        to="/layout/cart"
        className={({ isActive }) =>
          `${baseStyle} ${isActive ? activeStyle : inactiveStyle}`
        }
      >
        🛒 Cart
        <span className="ml-auto bg-yellow-400 text-black text-xs font-bold px-2 py-0.5 rounded-full">
          {cartCount}
        </span>
      </NavLink>
}
      {role=="user"&&
      <NavLink
        to="/layout/watchlist"
        className={({ isActive }) =>
          `${baseStyle} ${isActive ? activeStyle : inactiveStyle}`
        }
      >
        🛒 watchlist
      </NavLink>
      
}
    </section>
  );
};

export default Sidebar;
