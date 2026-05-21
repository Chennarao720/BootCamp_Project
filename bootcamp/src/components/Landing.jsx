import Typewriter from "typewriter-effect";
import Lottie from "lottie-react";
import animationData from "../assets/animation.json";
import { Link } from "react-router-dom";

let Landing = () => {
  return (
    <div className="flex justify-center items-center h-screen ">
      <div className="relative h-screen w-full overflow-hidden ">
      {/* 🔹 Background Lottie */}
      <Lottie 
        animationData={animationData} 
        loop 
        autoplay 
        className="absolute inset-0 w-[50%] h-full -z-10" 
      />
      <h1 className="text-4xl font-bold absolute left-150 top-50 text-orange-500 hover:text-[black]-500 text-center w-[500px]">
        <Typewriter
          options={{
            strings: ["Welcome to Mybootcamp", "You are just onestep away from success "],
            autoStart: true,
            loop: true,
            delay: 100, // correct option (instead of speed)
          }}
        /> <br /><br /><br />
        <section className="pl-50">
      <Link to="/Signup"> <h1 className="bg-[white]  drop-shadow-md flex items-center w-50 h-10  justify-center rounded-2xl text-[orange] font-semibold text-[15px]">Start your carrier today</h1></Link> 
     </section> </h1>
    </div>
    </div>
  );
};

export default Landing;
