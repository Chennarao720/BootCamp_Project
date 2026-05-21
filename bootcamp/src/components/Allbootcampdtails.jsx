import { useContext, useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { mycontext } from "./GlobalContext";

let Allbootcampdtails = () => {
  let location = useLocation();
  // let{role}=useContext(mycontext)
  let role = localStorage.getItem("role");
  let access=localStorage.getItem("token")
  const { _id } = useParams();
  // console.log(location);
  const [bootcamp, setBootcamp] = useState(null);
  const fetchboot = async () => {
    // http://localhost:5000/api/v1/bootcamps
    // const res=await fetch(`http://localhost:5000/api/v1/bootcamps/${_id}`)
    const res = await fetch(`http://localhost:8080/bootcamp/bootbyid/${_id}`);
    const response = await res.json();
    setBootcamp(response);
  };

  const dele = async () => {
    try {
      await fetch(
        `http://localhost:8080/bootcamp/deletebootcamp/${_id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${access}` },
        }
      );
    } catch (err) {
      console.error("Delete failed", err);
    }
  };
  useEffect(() => {
    fetchboot();
  }, []);
  let {
    photo,
    name,
    description,
    address,
    email,
    housing,
    id,
    jobAssistance,
    jobGuarantee,
    website,
    createdAt,
    acceptGi,
    careers,
  } = bootcamp || {};
  return (
    <div
      className="min-h-screen w-full flex justify-center items-center 
  bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] px-4"
    >
      <div
        className="w-full max-w-md bg-[#111827] rounded-2xl shadow-2xl 
    overflow-hidden border border-white/10"
      >
        {/* Header */}
        <div
          className="relative h-40 bg-gradient-to-r from-[#FFB900] to-[#F16F1D] 
      flex justify-center items-center"
        >
          <img
            src={photo}
            alt={name}
            className="h-28 w-28 rounded-full border-4 border-[#111827] 
          object-cover shadow-lg"
          />
        </div>

        {/* Content */}
        <div className="p-6 text-gray-200 space-y-3">
          <h1 className="text-center text-2xl font-bold text-white">{name}</h1>

          <p className="text-sm text-gray-400 text-center">{description}</p>

          <div className="space-y-2 text-sm mt-4">
            <p>
              <span className="text-[#FFB900] font-semibold">📍 Address:</span>{" "}
              {address || "N/A"}
            </p>

            <p>
              <span className="text-[#FFB900] font-semibold">📧 Email:</span>{" "}
              {email || "N/A"}
            </p>

            <p>
              <span className="text-[#FFB900] font-semibold">🎓 Careers:</span>{" "}
              {careers || "N/A"}
            </p>

            <p>
              <span className="text-[#FFB900] font-semibold">🏠 Housing:</span>{" "}
              {housing ? "Yes" : "No"}
            </p>

            <p>
              <span className="text-[#FFB900] font-semibold">
                💼 Job Assistance:
              </span>{" "}
              {jobAssistance ? "Yes" : "No"}
            </p>

            <p>
              <span className="text-[#FFB900] font-semibold">
                🎯 Job Guarantee:
              </span>{" "}
              {jobGuarantee ? "Yes" : "No"}
            </p>

            <p>
              <span className="text-[#FFB900] font-semibold">
                🎖 GI Accepted:
              </span>{" "}
              {acceptGi ? "Yes" : "No"}
            </p>

            <p>
              <span className="text-[#FFB900] font-semibold">🌐 Website:</span>{" "}
              <a
                href={website}
                target="_blank"
                rel="noreferrer"
                className="text-blue-400 hover:underline break-all"
              >
                {website}
              </a>
            </p>

            {createdAt && (
              <p>
                <span className="text-[#FFB900] font-semibold">
                  📅 Created At:
                </span>{" "}
                {new Date(createdAt).toLocaleDateString()}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="pt-5 flex justify-center gap-3">
            {role === "admin" && (
              <Link
                to={`/layout/viewmore/${_id}/createcourse`}
                state={bootcamp}
                className="px-4 py-2 rounded-lg bg-[#FFB900] text-black 
              font-semibold hover:scale-105 transition"
              >
                Create Course
              </Link>
            )}
                {role === "admin" && (
            <Link to={`/layout/viewmore/editbootcamp/${_id}`} state={bootcamp}>
              <button
                className="px-4 py-2 rounded-lg bg-[#F16F1D] text-white 
    font-semibold hover:scale-105 transition"
              >
                Edit
              </button>
            </Link>
            )}

             {role === "admin" && (
              <button onClick={dele}
                className="px-4 py-2 rounded-lg bg-[#F16F1D] text-white 
    font-semibold hover:scale-105 transition"
              >
                Delete
              </button>
            
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default Allbootcampdtails;
