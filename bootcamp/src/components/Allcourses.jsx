import { useEffect, useState, useContext } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { CartContext } from "./CartContext";
import { loadRazorpayScript } from "../utils/razorpay";
import "react-toastify/dist/ReactToastify.css";

const Allcourses = () => {
  const [course, setCourse] = useState([]);
  const [search, setSearch] = useState("");
  const { cart = [], fetchCart } = useContext(CartContext);
  const [enrolledIds, setEnrolledIds] = useState([]);

  const { bootcampId } = useParams();
  const role = localStorage.getItem("role");
  const token = sessionStorage.getItem("token");

  // 🔹 Fetch all courses
  const fetchCourses = async () => {
    try {
      const res = await fetch("http://localhost:8080/bootcamp/findallcourses");
      const data = await res.json();
      setCourse(data);
    } catch {
      toast.error("Failed to load courses");
    }
  };

  // 🔹 Fetch enrolled courses (watchlist)
  const fetchWatchList = async () => {
    if (!token) return;

    const res = await fetch("http://localhost:8080/bootcamp/watchlist", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    setEnrolledIds(data.map((c) => c.courseId));
  };

  useEffect(() => {
    fetchCourses();
    fetchWatchList();
  }, []);

  // 🔍 Filter
  const filteredCourses = course.filter(
    (c) =>
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.minimumSkill.toLowerCase().includes(search.toLowerCase()),
  );

  const deleteCourse = async (id) => {
    try {
      await fetch(`http://localhost:8080/bootcamp/deletecourse/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      setCourse((prev) => prev.filter((c) => c.id !== id));
      toast.success("🗑️ Course deleted");
    } catch {
      toast.error("❌ Failed to delete course");
    }
  };

  // 🛒 Add to cart
  const addtocart = async (id) => {
    await fetch(`http://localhost:8080/bootcamp/cart/add/${id}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });

    toast.success("Added to cart 🛒");
    fetchCart();
  };

const enrollNow = async (courseId) => {
  // 1️⃣ ADD TO CART FIRST
  await fetch(`http://localhost:8080/bootcamp/cart/add/${courseId}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });

  // ✅ IMPORTANT: sync frontend cart
  await fetchCart();

  // 2️⃣ LOAD RAZORPAY
  const loaded = await loadRazorpayScript(
    "https://checkout.razorpay.com/v1/checkout.js"
  );

  if (!loaded) {
    toast.error("Razorpay failed to load");
    return;
  }

  const res = await fetch(
    "http://localhost:8080/bootcamp/order/razorpay",
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  if (!res.ok) {
    toast.error("Order creation failed");
    return;
  }

  const data = await res.json();

  const options = {
    key: data.key,
    amount: data.amount * 100,
    currency: "INR",
    name: "BootCamp",
    order_id: data.razorpayOrderId,
    handler: async () => {
      await fetch("http://localhost:8080/bootcamp/payment/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ orderId: data.orderId }),
      });

      toast.success("🎉 Enrolled successfully");

      // ✅ mark as enrolled
      setEnrolledIds((prev) => [...prev, courseId]);
    },
  };

  new window.Razorpay(options).open();
};



  return (
    <section className="min-h-screen w-full bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] px-10 py-10">
      {/* TITLE */}
      <h1 className="text-center text-3xl font-extrabold text-[#FFB900] mb-6">
        🎓 Available Courses
      </h1>

      {/* SEARCH */}
      <div className="flex justify-center mb-10">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Search by course or skill..."
          className="
            w-full max-w-md px-5 py-3 rounded-2xl
            bg-white/20 backdrop-blur-md
            text-white placeholder-gray-300
            border border-white/30
            focus:ring-2 focus:ring-[#FFB900]
            outline-none transition
          "
        />
      </div>

      {/* COURSES */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredCourses.map((e) => {
          const {
            id,
            title,
            discription,
            duration,
            image,
            minimumSkill,
            price,
            scholarshipAvailable,
          } = e;

          const isInCart = cart.some((i) => i.courseId === id);
          const isEnrolled = enrolledIds.includes(id);

          return (
            <div
              key={id}
              className="
                rounded-3xl bg-white/20 backdrop-blur-lg
                border border-white/30
                shadow-xl hover:shadow-2xl
                hover:-translate-y-2
                transition-all duration-300
              "
            >
              {/* IMAGE */}
              <div className="flex justify-center pt-6">
                <img
                  src={image}
                  alt={title}
                  className="
                    h-28 w-28 rounded-full object-cover
                    border-4 border-white/70
                    shadow-md hover:scale-105 transition
                  "
                />
              </div>

              {/* CONTENT */}
              <div className="px-6 py-5 text-white space-y-3">
                <h2 className="text-xl font-bold text-center text-[#FFB900]">
                  {title}
                </h2>

                <p className="text-sm text-gray-200 text-center">
                  {discription}
                </p>

                <div className="flex justify-between text-sm">
                  <span className="bg-white/20 px-3 py-1 rounded-full">
                    ⏱ {duration} Months
                  </span>
                  <span className="bg-white/20 px-3 py-1 rounded-full">
                    💰 ₹{price}
                  </span>
                </div>

                <p className="text-sm">
                  <span className="font-semibold text-[#FFB900]">Skills:</span>{" "}
                  {minimumSkill}
                </p>

                <p className="text-sm">
                  <span className="font-semibold text-[#FFB900]">
                    Scholarship:
                  </span>{" "}
                  {scholarshipAvailable ? "Available 🎉" : "Not Available"}
                </p>

                {/* BUTTONS */}
                <div className="flex justify-center gap-4 pt-4 flex-wrap">
                  {role === "admin" ? (
                    <>
                      {/* EDIT */}
                      <Link
                        to={`/layout/${bootcampId}/courses/edit/${id}`}
                        state={e}
                      >
                        <button className="px-5 py-2 rounded-xl bg-yellow-400 text-black font-semibold hover:bg-yellow-500 transition">
                          Edit
                        </button>
                      </Link>

                      {/* DELETE */}
                      <button
                        onClick={() => deleteCourse(id)}
                        className="px-5 py-2 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 transition"
                      >
                        Delete
                      </button>


                 <Link to={`/layout/AddVideo/${id}`}
                 state={e}>
                      <button
                        className="px-5 py-2 rounded-xl bg-green-500 text-white font-semibold hover:bg-green-600 transition"
                      >
                        Add Videos
                      </button>
                      </Link>
                    </>
                  ) : (
                    <>
                      {/* ENROLL */}
                      <button
                        onClick={() => enrollNow(id)}
                        disabled={isEnrolled}
                        className={`px-6 py-2 rounded-xl font-semibold transition
          ${
            isEnrolled
              ? "bg-green-400 text-white cursor-not-allowed"
              : "bg-gradient-to-r from-[#FFE08A] to-[#FFB703] text-black hover:scale-105"
          }
        `}
                      >
                        {isEnrolled ? "Enrolled ✅" : "Enroll"}
                      </button>

                      {/* ADD TO CART */}
                      <button
                        onClick={() => addtocart(id)}
                        disabled={isInCart || isEnrolled}
                        className={`px-6 py-2 rounded-xl font-semibold transition
          ${
            isInCart || isEnrolled
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-[#FFE08A] to-[#FFB703] text-black hover:scale-105"
          }
        `}
                  >
                        {isInCart ? "Added 🛒" : "Add to Cart"}
                      </button>
                    </>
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

export default Allcourses;
