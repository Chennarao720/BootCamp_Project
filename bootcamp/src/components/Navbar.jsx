import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { mycontext } from "./GlobalContext";

const Navbar = () => {
  const { token, setToken } = useContext(mycontext);

  let log=()=>{
    setToken(null);
  }
  return (
    <section className="flex justify-around items-center h-20 text-[24px] bg-[#F5F5DC]">
      <Link to="/">
        <h1 className="text-orange-500 font-bold" onClick={log}>My BootCamp</h1>
      </Link>

      {!token ? (
        <div className="flex gap-4">
          <Link to="/Signup">
            <h1 className="bg-[#98354e] text-white px-6 py-1 rounded-2xl text-[17px] font-semibold">
              Register
            </h1>
          </Link>
          <Link to="/Signin">
            <h1 className="bg-[#98354e] text-white px-6 py-1 rounded-2xl text-[17px] font-semibold">
              Login
            </h1>
          </Link>
        </div>
      ) : (
        <Link>
          <h1
            onClick={() => {
              sessionStorage.clear();
              setToken(null);
              setRole(null);
              navigate("/Signin", { replace: true });
            }}
            className="bg-[#98354e] text-white px-6 py-1 rounded-2xl text-[17px] font-semibold"
          >
            Logout
          </h1>
        </Link>
      )}
    </section>
  );
};

export default Navbar;
