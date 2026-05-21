import React, { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const AddVideo = () => {
  const { _id } = useParams();
  console.log(_id);
  
  const token = localStorage.getItem("token");
  console.log(token);
  
let nav=useNavigate();

  const [video, setVideo] = useState({
    title: "",
    videoUrl: "",
    videoOrder: "",
    isDemo: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "isDemo") {
      setVideo({ ...video, isDemo: value === "true" });
    } else {
      setVideo({ ...video, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(
        `http://localhost:8080/bootcamp/course/${_id}/video`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(video),
        }
      );

      if (!res.ok) throw new Error("Failed");

      toast.success("Video added successfully 🎉");

      setVideo({
        title: "",
        videoUrl: "",
        videoOrder: "",
        isDemo: false,
      });
    } catch (err) {
      toast.error("Failed to add video ❌");
    }
  };

  return (
    <section className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] px-4">
      <div className="w-full max-w-lg rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl p-8">

        <h1 className="text-center text-3xl font-extrabold mb-6 
        bg-gradient-to-r from-[#FFB900] to-[#F16F1D] 
        bg-clip-text text-transparent">
          🎥 Add Course Video
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Title */}
          <input
            type="text"
            name="title"
            value={video.title}
            onChange={handleChange}
            placeholder="Video Title"
            required
            className="w-full h-11 rounded-xl px-4
            bg-white/10 text-white placeholder-gray-300
            border border-white/25 backdrop-blur-md
            outline-none transition-all duration-300
            focus:border-[#FFB900]
            focus:ring-2 focus:ring-[#FFB900]/40"
          />

          {/* Video URL */}
          <input
            type="url"
            name="videoUrl"
            value={video.videoUrl}
            onChange={handleChange}
            placeholder="Video URL (MP4 link)"
            required
            className="w-full h-11 rounded-xl px-4
            bg-white/10 text-white placeholder-gray-300
            border border-white/25 backdrop-blur-md
            outline-none transition-all duration-300
            focus:border-[#FFB900]
            focus:ring-2 focus:ring-[#FFB900]/40"
          />

          {/* Video Order */}
          <input
            type="number"
            name="videoOrder"
            value={video.videoOrder}
            onChange={handleChange}
            placeholder="Video Order"
            required
            className="w-full h-11 rounded-xl px-4
            bg-white/10 text-white placeholder-gray-300
            border border-white/25 backdrop-blur-md
            outline-none transition-all duration-300
            focus:border-[#FFB900]
            focus:ring-2 focus:ring-[#FFB900]/40"
          />

          {/* Demo Toggle */}
          <div className="flex items-center gap-6 text-white">
            <span className="font-semibold">Is Demo:</span>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="isDemo"
                value="true"
                checked={video.isDemo === true}
                onChange={handleChange}
              />
              Yes
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="isDemo"
                value="false"
                checked={video.isDemo === false}
                onChange={handleChange}
              />
              No
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full h-11 rounded-xl font-bold text-black
            bg-gradient-to-r from-[#FFB900] to-[#F16F1D]
            hover:scale-105 active:scale-95
            transition-all duration-300 shadow-lg"
          >
            Add Video
          </button>

          <button
            onClick={()=>nav(-1)}
            className="flex-2 h-10 w-20 rounded-xl font-bold text-white
              bg-[#262626] hover:bg-[#333]
              transition-all duration-300"
          >
           Cancel
          </button>
        </form>
      </div>
    </section>
  );
};

export default AddVideo;
