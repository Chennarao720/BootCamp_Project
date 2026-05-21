// import { Outlet } from "react-router-dom"
// import Sidebar from "./Sidebar"
// import Lottie from "lottie-react"
// import animationData1 from "../assets/Inner.json"

// let Layout=()=>{

//     return <>
//     <nav className="flex  w-full">
//     <Sidebar></Sidebar>
//     <section className="flex justify-center items-center w-full  h-150">
//         <Lottie
//         animationData={animationData1} 
//         loop 
//         autoplay 
//         className="absolute inset-0 w-full h-full -z-10" 
//       />
//     </section>
//     <Outlet></Outlet>
//     </nav>
//     </>
// }
// export default Layout
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Lottie from "lottie-react";
import animationData1 from "../assets/Inner.json";

let Layout = () => {
  const location = useLocation();

  // show animation only when path === "/layout"
  const showAnimation = location.pathname === "/layout";

  return (
    <>
      <nav className="flex w-full min-h-screen">
        <Sidebar />
        <section className="flex justify-center items-center w-full  relative">
          {showAnimation && (
            <Lottie
              animationData={animationData1}
              loop
              autoplay
              className="absolute inset-0 w-280  h-127 z-10"
            />
          )}
          <Outlet />
        </section>
      </nav>
    </>
  );
};

export default Layout;
