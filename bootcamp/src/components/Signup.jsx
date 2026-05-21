import React, { useContext, useEffect, useState } from "react";
import { FaUser, FaEye, FaEyeSlash } from "react-icons/fa";
import { MdEmail, MdOutlinePassword } from "react-icons/md";
import { FaUserTag } from "react-icons/fa6";
import { RxAvatar } from "react-icons/rx";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { mycontext } from "./GlobalContext";

const Signup = () => {
  const navigate = useNavigate();
  const { setRole } = useContext(mycontext);

  const [state, setState] = useState({
    name:"",
    email:"",
    password: "",
    role: "",
    Avatar_url: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setState({ ...state, [name]: value });
  };

  const tost = () => toast.success("Registered successfully! 🚀");
  const submit = async (e) => {
    e.preventDefault();
    const result = await fetch("http://localhost:8080/bootcamp/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(state),
    });
    const response = await result.json();
    console.log(response);
    console.log(state);
   setRole(response.role);
    tost();
    navigate("/Signin");
  };

  const { name, email, password, role, Avatar_url } = state;

  return (
  <section className="min-h-screen flex justify-center items-center bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] animate-fadeIn">
    <div className="w-[420px] rounded-3xl bg-white/10 backdrop-blur-xl shadow-2xl border border-white/20 p-6 animate-fadeIn">
      <h1 className="text-center text-2xl font-bold text-[#FFB900] mb-4 tracking-wide">
        Create Account 🚀
      </h1>

      <form className="space-y-4">
        {/* Name */}
        <div>
          <label className="text-sm text-gray-300">Enter Name</label>
          <div className="relative">
            {name === "" && (
              <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            )}
            <input
              type="text"
              name="name"
              value={name}
              onChange={handleChange}
              placeholder="Enter Name"
              className="w-full h-11 rounded-lg bg-[#1f1f1f] px-10 text-white outline-none
                         border border-transparent focus:border-[#FFB900]
                         focus:ring-2 focus:ring-[#FFB900]/50 transition-all duration-300"
            />
          </div>
        </div>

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

        {/* Role */}
        <div>
          <label className="text-sm text-gray-300">Enter Role</label>
          <div className="relative">
            {role === "" && (
              <FaUserTag className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            )}
            <select
              name="role"
              value={role}
              onChange={handleChange}
              className="w-full h-11 rounded-lg bg-[#1f1f1f] px-10 text-white outline-none
                         border border-transparent focus:border-[#FFB900]
                         focus:ring-2 focus:ring-[#FFB900]/50 transition-all duration-300"
            >
              <option value="">-- Select Role --</option>
              <option value="user">User</option>
              <option value="publisher">Publisher</option>
            </select>
          </div>
        </div>

        {/* Avatar */}
        <div>
          <label className="text-sm text-gray-300">Avatar</label>
          <div className="relative">
            {Avatar_url === "" && (
              <RxAvatar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            )}
            <input
              type="url"
              name="Avatar_url"
              value={Avatar_url}
              onChange={handleChange}
              placeholder="Enter Avatar Url"
              className="w-full h-11 rounded-lg bg-[#1f1f1f] px-10 text-white outline-none
                         border border-transparent focus:border-[#FFB900]
                         focus:ring-2 focus:ring-[#FFB900]/50 transition-all duration-300"
            />
          </div>
        </div>

        {/* Button */}
        <button
          onClick={submit}
          className="w-full h-11 rounded-lg font-bold text-black bg-gradient-to-r
                     from-[#FFB900] to-[#F16F1D]
                     hover:scale-105 active:scale-95
                     transition-all duration-300 shadow-lg"
        >
          Sign Up
        </button>

        {/* Link */}
        <Link to="/Signin">
          <p className="text-center text-xs text-gray-300 mt-2">
            Already have an account?
            <span className="text-[#FFB900] font-semibold ml-1 hover:underline">
              Login
            </span>
          </p>
        </Link>
      </form>
    </div>
    
  </section>
  
);



};

export default Signup;
