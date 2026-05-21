import React, { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { mycontext } from "./GlobalContext";

const CreateCourse = () => {
  const { bootcampId } = useParams();
  // const { token } = useContext(mycontext);
  let token =localStorage.getItem("token")
  const [state, setState] = useState({
    title: "",
    description: "",
    duration: "",
    price: "",
    minimumSkill: "",
    scholarshipAvailable: false,
    image: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setState({
      ...state,
      [name]:
        name === "scholarshipAvailable" ? value === "true" : value,
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      // http://localhost:5000/api/v1/bootcamps/${bootcampId}/courses
      const res = await fetch(
        `http://localhost:8080/bootcamp/${bootcampId}/course`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(state),
        }
      );

      await res.json();
      toast.success("Course created successfully 🚀");

      setState({
        title: "",
        description: "",
        duration: "",
        price: "",
        minimumSkill: "",
        scholarshipAvailable: false,
        image: "",
      });
    } catch (err) {
      toast.error("Failed to create course ❌");
    }
  };

  return (
    <section className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] px-4">
      {/* Card */}
      <div className="w-full max-w-lg rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl p-8">
        <h1 className="text-center text-3xl font-extrabold mb-6 bg-gradient-to-r from-[#FFB900] to-[#F16F1D] bg-clip-text text-transparent">
          📘 Create Course
        </h1>

        <form onSubmit={submit} className="space-y-4">
          {/* Title */}
          <input
            type="text"
            name="title"
            value={state.title}
            onChange={handleChange}
            placeholder="Course Title"
            required
            className="w-full h-11 rounded-xl px-4
            bg-white/10 text-white placeholder-gray-300
            border border-white/25 backdrop-blur-md
            outline-none transition-all duration-300
            focus:border-[#FFB900]
            focus:ring-2 focus:ring-[#FFB900]/40"
          />

          {/* Description */}
          <textarea
            name="description"
            value={state.description}
            onChange={handleChange}
            placeholder="Course Description"
            required
            className="w-full h-24 rounded-xl px-4 py-2
            bg-white/10 text-white placeholder-gray-300
            border border-white/25 backdrop-blur-md
            outline-none transition-all duration-300
            focus:border-[#FFB900]
            focus:ring-2 focus:ring-[#FFB900]/40"
          />

          {/* Duration */}
          <input
            type="number"
            name="duration"
            value={state.duration}
            onChange={handleChange}
            placeholder="Duration (Months)"
            required
            className="w-full h-11 rounded-xl px-4
            bg-white/10 text-white placeholder-gray-300
            border border-white/25 backdrop-blur-md
            outline-none transition-all duration-300
            focus:border-[#FFB900]
            focus:ring-2 focus:ring-[#FFB900]/40"
          />

          {/* Price */}
          <input
            type="number"
            name="price"
            value={state.price}
            onChange={handleChange}
            placeholder="Price (₹)"
            required
            className="w-full h-11 rounded-xl px-4
            bg-white/10 text-white placeholder-gray-300
            border border-white/25 backdrop-blur-md
            outline-none transition-all duration-300
            focus:border-[#FFB900]
            focus:ring-2 focus:ring-[#FFB900]/40"
          />

          {/* Minimum Skill */}
          <select
            name="minimumSkill"
            value={state.minimumSkill}
            onChange={handleChange}
            required
            className="w-full h-11 rounded-xl px-4
            bg-white/10 text-white
            border border-white/25 backdrop-blur-md
            outline-none transition-all duration-300
            focus:border-[#FFB900]
            focus:ring-2 focus:ring-[#FFB900]/40"
          >
            <option value="" className="text-black">
              Select Minimum Skill
            </option>
            <option value="Beginner" className="text-black">
              Beginner
            </option>
            <option value="Intermediate" className="text-black">
              Intermediate
            </option>
            <option value="Advanced" className="text-black">
              Advanced
            </option>
          </select>

          {/* Image */}
          <input
            type="url"
            name="image"
            value={state.image}
            onChange={handleChange}
            placeholder="Course Image URL"
            required
            className="w-full h-11 rounded-xl px-4
            bg-white/10 text-white placeholder-gray-300
            border border-white/25 backdrop-blur-md
            outline-none transition-all duration-300
            focus:border-[#FFB900]
            focus:ring-2 focus:ring-[#FFB900]/40"
          />

          {/* Scholarship */}
          <div className="flex items-center gap-6 text-white">
            <span className="font-semibold">Scholarship:</span>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="scholarshipAvailable"
                value="true"
                checked={state.scholarshipAvailable === true}
                onChange={handleChange}
              />
              Yes
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="scholarshipAvailable"
                value="false"
                checked={state.scholarshipAvailable === false}
                onChange={handleChange}
              />
              No
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full h-11 rounded-xl font-bold text-black
            bg-gradient-to-r from-[#FFB900] to-[#F16F1D]
            hover:scale-105 active:scale-95
            transition-all duration-300 shadow-lg"
          >
            Create Course
          </button>
        </form>
      </div>
    </section>
  );
};

export default CreateCourse;
