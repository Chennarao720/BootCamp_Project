import React, { useContext, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { toast } from "react-toastify";
import { mycontext } from "./GlobalContext";

const CreateBootCamp = () => {
  const { token } = useContext(mycontext);
console.log(token);

  let access = localStorage.getItem("role");

  const [state, setState] = useState({
    name: "",
    email: "",
    description: "",
    website: "",
    address: "",
    careers: "",
    photo: "",
  });

  const { name, email, description, website, address, careers, photo } = state;

  const handleChange = (e) => {
  const { name, value } = e.target;
  setState({
    ...state,
    [name]: value, // ✅ always string
  });
};


 const submit = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch(
      "http://localhost:8080/bootcamp/createbootcamp",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(state),
      }
    );

    if (!res.ok) {
      throw new Error("Failed to create bootcamp");
    }

    const data = await res.json();

    toast.success("Bootcamp created successfully 🚀");

    // ✅ Reset form ONLY on success
    setState({
      name: "",
      email: "",
      description: "",
      website: "",
      address: "",
      careers: "",
      photo: "",
    });

  } catch (error) {
    console.error(error);
    toast.error("❌ Failed to create bootcamp");
  }
};


  // ❌ NOT ADMIN
  if (access !== "admin") {
    return (
      <h1 className="text-center text-red-500 text-xl mt-20">
        ❌ Access Denied (Admin only)
      </h1>
    );
  }

  return (
    <section className="min-h-screen flex justify-center items-center bg-gradient-to-br w-full from-[#0f2027] via-[#203a43] to-[#2c5364]">
      <div
        className="
          w-[440px]
          bg-white/10 backdrop-blur-xl
          border border-white/20
          rounded-3xl
          shadow-2xl
          p-8
          transition-all duration-500
          hover:shadow-yellow-400/30
        "
      >
        <h1 className="text-center text-2xl font-extrabold text-[#FFB900] mb-6">
          🚀 Create Bootcamp
        </h1>

        <form className="space-y-4">
          {[
            { name: "name", placeholder: "Bootcamp Name" },
            { name: "email", placeholder: "Email" },
            { name: "website", placeholder: "Website" },
            { name: "photo", placeholder: "Photo URL" },
          ].map((field) => (
            <input
              key={field.name}
              name={field.name}
              value={state[field.name]}
              onChange={handleChange}
              placeholder={field.placeholder}
              className="
                w-full h-11 px-4
                rounded-xl
                bg-black/40 text-white
                border border-white/20
                focus:outline-none
                focus:border-[#FFB900]
                focus:ring-2 focus:ring-[#FFB900]/40
                transition-all duration-300
              "
            />
          ))}

          <textarea
            name="description"
            value={description}
            onChange={handleChange}
            placeholder="Description"
            className="
              w-full h-20 px-4 py-2
              rounded-xl
              bg-black/40 text-white
              border border-white/20
              focus:outline-none
              focus:border-[#FFB900]
              focus:ring-2 focus:ring-[#FFB900]/40
              transition-all duration-300
            "
          />

          <textarea
            name="address"
            value={address}
            onChange={handleChange}
            placeholder="Address"
            className="
              w-full h-16 px-4 py-2
              rounded-xl
              bg-black/40 text-white
              border border-white/20
              focus:outline-none
              focus:border-[#FFB900]
              focus:ring-2 focus:ring-[#FFB900]/40
              transition-all duration-300
            "
          />

          <select
            name="careers"
            value={careers}
            onChange={handleChange}
            className="
              w-full h-11 px-4
              rounded-xl
              bg-black/40 text-white
              border border-white/20
              focus:outline-none
              focus:border-[#FFB900]
              transition-all duration-300
            "
          >
            <option value="">Select Career</option>
            <option value="java">Java</option>
            <option value="react">React</option>
            <option value="fullstack">Full Stack</option>
          </select>

          <button
            onClick={submit}
            className="
              w-full h-12
              rounded-2xl
              font-bold text-lg
              text-black
              bg-gradient-to-r from-[#FFB900] to-[#F16F1D]
              hover:from-[#F16F1D] hover:to-[#FFB900]
              transition-all duration-300
              hover:scale-[1.03]
              active:scale-95
              shadow-lg
            "
          >
            Create Bootcamp
          </button>
        </form>
      </div>
    </section>
  );
};

export default CreateBootCamp;
