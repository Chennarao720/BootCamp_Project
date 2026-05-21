import React, { useState } from "react";
import { CgProfile } from "react-icons/cg";
import { FaUser } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { MdOutlinePassword } from "react-icons/md";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { FaUserTag } from "react-icons/fa6";
import { RxAvatar } from "react-icons/rx";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaMapMarkerAlt } from "react-icons/fa";
import { IoMdLink } from "react-icons/io";
import { BiDetail } from "react-icons/bi"; 
import { MdDescription } from "react-icons/md";
// import { Navigate } from "react-router-dom";
const UpdateBootCamp = () => {
    // const navigate =useNavigate()
  let [state, setState] = useState({
    Name: "",
    email: "",
    textarea: "",
    website:"",
    address:"",
    Course:"",
    Url:""
  });
  const tost=()=>{
    toast.success("Registred successfully! 🚀");
  }
  let [showPassword, setShowPassword] = useState(false);
  let { Name, email,textarea,website,address,Course, Password,role,Url } = state;
  let handleChange = (e) => {
    let { name, value } = e.target;
    setState({
      ...state,
      [name]: value,
    });
    // console.log(e.target);
  };
  let submit = (e) => {
    e.preventDefault();
    console.log(state);
    tost()
     navigate("/signin");
  };
  return (
    <>
      <section className=" h-150 flex justify-center bg-[#262626] items-center ">
        <h1 className=" h-147 w-100 rounded-2xl bg-[#111111] items-center flex flex-col gap-3 justify-center ">
          <h1 className="text-[#FFB900]  font-bold text-[20px]">Update BootCamp</h1>
          <div className="border-2 border-[#F16F1D] w-85 h-130 flex justify-center items-center rounded-2xl text-[white] ">
            <form action="">
              <h1 className="flex flex-col  w-70 h-120 gap-5">
                {/* <label htmlFor="" className="font-semibold text-[gray]">
                  Enter Name
                </label> */}
                <div className="relative text-white">
                  {Name === "" && (
                    <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />)}
                  <input
                    type="text"
                    name="Name"
                    value={Name}
                    className="border-[#262626] w-[91%] rounded-md h-10 px-10 text-[white] bg-[#262626]"
                    placeholder="Enter the Name"
                    onChange={handleChange}
                    id=""
                  />
                </div>
                {/* <label htmlFor="" className="font-semibold text-[gray]">
                  Enter Your Email
                </label> */}
                <div className="relative text-white">
                  {email === "" && (
                    <MdEmail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  )}
                  <input
                    type="email"
                    name="email"
                    value={email}
                    className="border-[#262626] w-[91%] rounded-md h-10 px-10 text-[white] bg-[#262626]"
                    placeholder="Enter Email"
                    onChange={handleChange}
                    id=""
                  />
                </div>
               
                 <div className="relative text-white">
                  {textarea === "" && (
                    <MdDescription className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  )}
                  <textarea
                    type="text"
                    name="textarea"
                    value={textarea}
                    className="border-[#262626] w-[91%] rounded-md h-10 px-10 text-[white] bg-[#262626]"
                    placeholder="Enter Some discription"
                    onChange={handleChange}
                    id=""
                  />
                </div>
                <div className="relative text-white">
                  {website === "" && (
                    <IoMdLink  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  )}
                  <input
                    type="url"
                    name="website"
                    value={website}
                    className="border-[#262626] w-[91%] rounded-md h-10 px-10 text-[white] bg-[#262626]"
                    placeholder="Enter the website"
                    onChange={handleChange}
                    id=""
                  />
                </div>
                <div className="relative text-white">
                  {address === "" && (
                    <FaMapMarkerAlt  className="absolute left-3 top-1/3 -translate-y-1/2 text-gray-400" />
                  )}
                  <textarea
                    type="text"
                    name="address"
                    value={address}
                    className="border-[#262626] w-[91%] rounded-md h-10 px-10  text-[white] bg-[#262626]"
                    placeholder="Enter the address"
                    onChange={handleChange}
                    id=""
                  />
                </div>
                {/* <label htmlFor="" className="font-semibold text-[gray]">
                  Enter Name
                </label> */}
                <div className="relative text-white">
                  {/* {role === "" && (
                    <FaUserTag className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" />
                  )} */}
                   <select
                  name="Course"
                value={Course}
                onChange={handleChange}
             className="w-[91%] h-10 border border-gray-600 px-10 rounded-md bg-[#262626] text-white px-3 ">
        <option value="">Webdevelopment</option>
        <option value="admin">Python</option>
        <option value="student">Java</option>
      </select>
                </div>
                {/* <label htmlFor="" className="font-semibold text-[gray]">
                  Avatar
                </label> */}
                <div className="relative text-white">
                  {Url === "" && (
                    <RxAvatar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  )}
                  <input
                    type="url"
                    name="Url"
                    value={Url}
                    className="border-[#262626] w-[91%] rounded-md h-10 px-10 text-[white] bg-[#262626]"
                    placeholder="Enter Avatar Url"
                    onChange={handleChange}
                    id=""
                  />
                </div>
              <button onClick={submit} className="font-bold h-10 w-[91%] rounded-md bg-[#FFB900]">Update BootCamp </button>
                {/* <h1 className="text-[12px] text-center">Already have an account?<span className="text-[#F16F1D]">Login</span></h1> */}
              </h1>

              
            </form>
          </div>
        </h1>
      </section>
    </>
  );
};

export default UpdateBootCamp