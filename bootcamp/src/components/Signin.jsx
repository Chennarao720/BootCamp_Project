import React, { useContext, useState } from "react";
import { MdEmail, MdOutlinePassword } from "react-icons/md";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { mycontext } from "./GlobalContext";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Signin = () => {
  const navigate = useNavigate();
  const { setToken, setRole } = useContext(mycontext);

  const [formdata, setFormdata] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const { email, password } = formdata;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormdata({ ...formdata, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
// http://localhost:8080/bootcamp/login
// http://localhost:5000/api/v1/auth/login
try{
    const result = await fetch("http://localhost:8080/bootcamp/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formdata),
    });
    const response = await result.json();
    console.log(response);
    
   if (response?.success) {
  sessionStorage.setItem("token", response.token);
  localStorage.setItem("token", response.token);

  localStorage.setItem("role", response.user.role);

  setToken(response.token);
  setRole(response.user.role);
  

  setTimeout(() => {
        window.location.replace("/layout");
      }, 1500);
}
else {

      toast.error(response?.message || "Login Failed ❌");

    }

}
 catch (error) {

    console.log(error);

    toast.error("Server Error ❌");

  }
  };

  return (
    <section className="min-h-screen flex justify-center items-center 
    bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] animate-fadeIn">

      <div className="w-[420px] rounded-3xl bg-white/10 backdrop-blur-xl
      shadow-2xl border border-white/20 p-6 animate-fadeIn">

        <h1 className="text-center text-2xl font-bold text-[#FFB900] mb-4 tracking-wide">
          Welcome Back 👋
        </h1>

        <form className="space-y-4">

          {/* Email */}
          <div>
            <label className="text-sm text-gray-300">Enter Your Email</label>
            <div className="relative">
              {email === "" && (
                <MdEmail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              )}
              <input
                type="email"
                name="email"
                value={email}
                onChange={handleChange}
                placeholder="Enter Email"
                className="w-full h-11 rounded-lg bg-[#1f1f1f] px-10 text-white outline-none
                border border-transparent focus:border-[#FFB900]
                focus:ring-2 focus:ring-[#FFB900]/50 transition-all duration-300"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-sm text-gray-300">Enter Your Password</label>
            <div className="relative">
              {password === "" && (
                <MdOutlinePassword className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              )}
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={password}
                onChange={handleChange}
                placeholder="Enter Password"
                className="w-full h-11 rounded-lg bg-[#1f1f1f] px-10 text-white outline-none
                border border-transparent focus:border-[#FFB900]
                focus:ring-2 focus:ring-[#FFB900]/50 transition-all duration-300"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400
                hover:text-[#FFB900] transition-colors duration-300"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {/* Button */}
          <button
            onClick={handleSubmit}
            className="w-full h-11 rounded-lg font-bold text-black
            bg-gradient-to-r from-[#FFB900] to-[#F16F1D]
            hover:scale-105 active:scale-95
            transition-all duration-300 shadow-lg"
          >
            Sign In
          </button>

          {/* Signup link */}
          <Link to="/Signup">
            <p className="text-center text-xs text-gray-300 mt-2">
              Don’t have an account?
              <span className="text-[#FFB900] font-semibold ml-1 hover:underline">
                Sign Up
              </span>
            </p>
          </Link>

        </form>
      </div>
    </section>
  );
};

export default Signin;
