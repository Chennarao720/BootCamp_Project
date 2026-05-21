import { useLocation, useNavigate } from "react-router-dom";
import { useState, useContext } from "react";
import { mycontext } from "./GlobalContext";
import { toast } from "react-toastify";

const EditBootcamp = () => {
  
  const navigate = useNavigate();
  // const { bootcampId } = useParams();
  const { state } = useLocation();
  const { token } = useContext(mycontext);
  let acc=localStorage.getItem("token")

  const [form, setForm] = useState({
    name: state?.name || "",
    email: state?.email || "",
    description: state?.description || "",
    address: state?.address || "",
    careers: state?.careers || "",
    website: state?.website || "",
    photo: state?.photo || "",
  });
  

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    console.log(state.id);
    
    const res = await fetch(
      `http://localhost:8080/bootcamp/updatebootcamp/${state.id}`,
      
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${acc}`,
        },
        body: JSON.stringify(form),
      }
    );

    if (res.ok) {
      toast.success("Bootcamp updated successfully 🌸");
      navigate(-1);
    } else {
      toast.error("Update failed ❌");
    }
  };

  return (
    <section
      className="min-h-screen w-full flex justify-center items-center 
      bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] 
      px-4 animate-fadeIn"
    >
      {/* FORM CARD */}
      <div
        className="w-[460px] rounded-3xl 
        bg-gradient-to-br from-white/90 via-white/80 to-white/70
        backdrop-blur-xl shadow-2xl border border-white/40 p-6"
      >
        {/* TITLE */}
        <h1
          className="text-center text-2xl font-extrabold 
          bg-gradient-to-r from-[#FFB900] to-[#F16F1D]
          bg-clip-text text-transparent mb-6 tracking-wide"
        >
          ✏️ Edit Bootcamp
        </h1>

        <form className="space-y-4">
          {/* Name */}
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Bootcamp Name"
            className="w-full h-11 rounded-xl bg-white px-4 text-gray-800
            placeholder-gray-400 outline-none border border-gray-200
            focus:border-[#FFB900] focus:ring-2 focus:ring-[#FFB900]/40
            shadow-sm hover:shadow-md transition-all duration-300"
          />

          {/* Email */}
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full h-11 rounded-xl bg-white px-4 text-gray-800
            placeholder-gray-400 outline-none border border-gray-200
            focus:border-[#FFB900] focus:ring-2 focus:ring-[#FFB900]/40
            shadow-sm hover:shadow-md transition-all duration-300"
          />

          {/* Description */}
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Description"
            className="w-full h-24 rounded-xl bg-white px-4 py-2 text-gray-800
            placeholder-gray-400 outline-none border border-gray-200
            focus:border-[#FFB900] focus:ring-2 focus:ring-[#FFB900]/40
            shadow-sm hover:shadow-md transition-all duration-300"
          />

          {/* Address */}
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Address"
            className="w-full h-20 rounded-xl bg-white px-4 py-2 text-gray-800
            placeholder-gray-400 outline-none border border-gray-200
            focus:border-[#FFB900] focus:ring-2 focus:ring-[#FFB900]/40
            shadow-sm hover:shadow-md transition-all duration-300"
          />

          {/* Careers */}
          <input
            name="careers"
            value={form.careers}
            onChange={handleChange}
            placeholder="Careers (comma separated)"
            className="w-full h-11 rounded-xl bg-white px-4 text-gray-800
            placeholder-gray-400 outline-none border border-gray-200
            focus:border-[#FFB900] focus:ring-2 focus:ring-[#FFB900]/40
            shadow-sm hover:shadow-md transition-all duration-300"
          />

          {/* Website */}
          <input
            name="website"
            value={form.website}
            onChange={handleChange}
            placeholder="Website"
            className="w-full h-11 rounded-xl bg-white px-4 text-gray-800
            placeholder-gray-400 outline-none border border-gray-200
            focus:border-[#FFB900] focus:ring-2 focus:ring-[#FFB900]/40
            shadow-sm hover:shadow-md transition-all duration-300"
          />

          {/* Photo */}
          <input
            name="photo"
            value={form.photo}
            onChange={handleChange}
            placeholder="Photo URL"
            className="w-full h-11 rounded-xl bg-white px-4 text-gray-800
            placeholder-gray-400 outline-none border border-gray-200
            focus:border-[#FFB900] focus:ring-2 focus:ring-[#FFB900]/40
            shadow-sm hover:shadow-md transition-all duration-300"
          />

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              onClick={handleUpdate}
              className="flex-1 h-11 rounded-xl font-bold text-black
              bg-gradient-to-r from-[#FFB900] to-[#F16F1D]
              hover:scale-105 active:scale-95
              transition-all duration-300 shadow-lg"
            >
              Update
            </button>

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex-1 h-11 rounded-xl font-bold text-white
              bg-[#262626] hover:bg-[#333]
              transition-all duration-300"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default EditBootcamp;
