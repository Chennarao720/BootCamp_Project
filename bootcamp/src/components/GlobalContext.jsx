import { createContext, useEffect, useState } from "react";

export const mycontext = createContext();

const GlobalContext = (props) => {
  const [token, setToken] = useState(undefined);
  const [role, setRole] = useState(undefined);
  const [bootcamp, setBootcamp] = useState([]);

  // ✅ Restore auth on refresh (RUNS ONLY ONCE)
  useEffect(() => {
    const storedToken = sessionStorage.getItem("token");
    const storedRole = sessionStorage.getItem("role");

    if (storedToken) setToken(storedToken);
    if (storedRole) setRole(storedRole);
  }, []); // 🔥 IMPORTANT

  const logout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("role");
    sessionStorage.clear();
  localStorage.clear();
    setToken(undefined);
    setRole(undefined);
  window.location.replace("/Signin");
  };

  return (
    <mycontext.Provider
      value={{token,setToken,role,setRole,bootcamp,setBootcamp,logout}}
    >
      {props.children}
    </mycontext.Provider>
  );
};

export default GlobalContext;
