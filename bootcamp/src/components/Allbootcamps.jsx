import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Allbootcamps = () => {
  const [state, setState] = useState([]);
  const [search, setSearch] = useState("");

  let role = sessionStorage.getItem("role");
  let access = sessionStorage.getItem("token");

  const fetchBootcamps = async () => {
    try {
      const res = await fetch("http://localhost:8080/bootcamp/findall");
      const result = await res.json();
      setState(result);
    } catch (err) {
      console.error("Error fetching bootcamps", err);
    }
  };

  useEffect(() => {
    fetchBootcamps();
  }, []);

  const dele = async (id) => {
    try {
      await fetch(
        `http://localhost:8080/bootcamp/deletebootcamp/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${access}` },
        }
      );
      setState((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  const filteredBootcamps = state.filter(
    (b) =>
      b.name.toLowerCase().includes(search.toLowerCase()) ||
      (b.description &&
        b.description.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <section
      className="min-h-screen w-full bg-gradient-to-br
      from-[#0f2027] via-[#203a43] to-[#2c5364]
      px-8 py-10"
    >
      <h1 className="text-center text-3xl font-extrabold text-[#FFB900] mb-8">
        🏫 Explore Bootcamps
      </h1>

      {/* 🔍 SEARCH */}
      <div className="flex justify-center mb-10">
        <input
          type="text"
          placeholder="🔍 Search bootcamp..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
            w-full max-w-md px-6 py-3 rounded-2xl
            bg-white/10 backdrop-blur-xl
            text-white placeholder-gray-300
            border border-white/20
            focus:outline-none focus:ring-2 focus:ring-[#FFB900]
            transition-all duration-300
          "
        />
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredBootcamps.length === 0 && (
          <p className="text-gray-300 col-span-full text-center">
            ❌ No bootcamps found
          </p>
        )}

        {filteredBootcamps.map((e) => {
          const { id, name, description, photo } = e;

          return (
            <div
              key={id}
              className="
                rounded-3xl bg-white/10 backdrop-blur-xl
                border border-white/20 shadow-2xl
                hover:scale-105 hover:shadow-yellow-400/30
                transition-all duration-300
              "
            >
              {/* IMAGE */}
              <div className="flex justify-center pt-6">
                <img
                  src={photo}
                  alt={name}
                  className="
                    h-28 w-28 rounded-full object-cover
                    border-4 border-[#FFB900]
                    shadow-lg
                  "
                />
              </div>

              {/* CONTENT */}
              <div className="px-6 py-6 text-white space-y-3">
                <h2 className="text-xl font-bold text-center text-[#FFB900]">
                  {name}
                </h2>

                <p className="text-sm text-gray-200 text-center line-clamp-3">
                  {description || "No description available"}
                </p>

                {/* ACTIONS */}
                <div className="flex gap-4 pt-4">
                  <Link
                    to={`/layout/viewmore/${id}`}
                    state={e}
                    className="
                      flex-1 text-center px-4 py-2 rounded-xl
                      font-semibold text-black
                      bg-gradient-to-r from-[#FFB900] to-[#F16F1D]
                      hover:scale-105 transition
                    "
                  >
                    View More
                  </Link>

                  {role === "admin" && (
                    <button
                      onClick={() => dele(id)}
                      className="
                        flex-1 px-4 py-2 rounded-xl font-semibold
                        bg-red-500 hover:bg-red-600 transition
                      "
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Allbootcamps;
