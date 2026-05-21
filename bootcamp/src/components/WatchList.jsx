import { useEffect, useState } from "react";

const WatchList = () => {
  const [courses, setCourses] = useState([]);
  const [videos, setVideos] = useState([]);
  const [activeVideo, setActiveVideo] = useState(null);
  const [open, setOpen] = useState(false);
  const [courseTitle, setCourseTitle] = useState("");

  const token = sessionStorage.getItem("token");

  // 🔹 Load purchased courses
  useEffect(() => {
    fetch("http://localhost:8080/bootcamp/watchlist", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then(setCourses);
  }, []);

  // ▶ Start learning
  const startLearning = async (courseId, title) => {
    const res = await fetch(
      `http://localhost:8080/bootcamp/course/${courseId}/videos`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    const data = await res.json();

    const sorted = data.sort(
      (a, b) => a.videoOrder - b.videoOrder
    );

    setVideos(sorted);
    setActiveVideo(sorted[0]); // 🔥 auto play first video
    setCourseTitle(title);
    setOpen(true);
  };

  const closeModal = () => {
    setOpen(false);
    setVideos([]);
    setActiveVideo(null);
    setCourseTitle("");
  };

  return (
    <>
      {/* MAIN PAGE */}
      <section
        className={`min-h-screen p-10 transition ${
          open ? "blur-sm pointer-events-none" : "bg-gray-100"
        }`}
      >
        <h1 className="text-3xl font-bold mb-6">🎓 My Courses</h1>

        {courses.length === 0 && <p>No courses purchased yet</p>}

        {courses.map((c) => (
          <div
            key={c.courseId}
            className="bg-white p-5 mb-4 rounded-xl shadow"
          >
            <h2 className="font-bold text-lg">{c.title}</h2>
            <p className="text-sm text-gray-600">
              Duration: {c.duration}
            </p>

            <button
              onClick={() =>
                startLearning(c.courseId, c.title)
              }
              className="mt-3 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              ▶ Start Learning
            </button>
          </div>
        ))}
      </section>

      {/* VIDEO MODAL */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-center items-center">
          <div className="bg-white w-[95%] max-w-6xl h-[85vh] rounded-2xl shadow-2xl flex overflow-hidden">

            {/* PLAYLIST */}
            <div className="w-1/3 border-r overflow-y-auto bg-gray-50">
              <div className="p-4 font-bold text-lg border-b">
                {courseTitle}
              </div>

              {videos.map((v) => (
                <div
                  key={v.id}
                  onClick={() => setActiveVideo(v)}
                  className={`p-4 cursor-pointer border-b hover:bg-gray-100 transition
                    ${
                      activeVideo?.id === v.id
                        ? "bg-blue-50 font-semibold"
                        : ""
                    }`}
                >
                  <p className="text-sm">{v.title}</p>

                  {v.demo && (
                    <span className="text-xs text-green-600">
                      Demo
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* VIDEO PLAYER */}
            <div className="flex-1 flex flex-col">
              {/* HEADER */}
              <div className="flex justify-between items-center p-4 border-b">
                <button
                  onClick={closeModal}
                  className="text-blue-600 hover:underline"
                >
                  ← Back
                </button>

                <button
                  onClick={closeModal}
                  className="text-xl font-bold text-gray-500 hover:text-black"
                >
                  ✕
                </button>
              </div>

              {/* PLAYER */}
              {activeVideo && (
                <div className="flex-1 p-4">
                  <iframe
                    src={activeVideo.videoUrl}
                    title={activeVideo.title}
                    className="w-full h-full rounded-lg"
                    allowFullScreen
                  />
                  <h3 className="mt-3 font-semibold text-lg">
                    {activeVideo.title}
                  </h3>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default WatchList;
