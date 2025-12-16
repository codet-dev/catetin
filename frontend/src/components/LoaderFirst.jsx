import { useEffect, useState } from "react";
import logo from "../assets/images/logo.png";

function LoaderFirst() {
  const [contain, setContain] = useState("h-8 w-8 rounded-full");
  const [text, setText] = useState("w-0 scale-x-0");

  useEffect(() => {
    setContain("h-[calc(100vh*1.5)] w-auto lg:w-[200%] lg:h-auto rounded-none");
    setText("");
  }, []);

  return (
    <div className="w-screen h-screen bg-red-200 flex justify-center items-center overflow-hidden">
      <div className={`aspect-1/1 bg-yellow  ${contain} transition-all duration-1000 delay-500 flex justify-center items-center`}>
        <img src={logo} alt="" />
        <h1 className={`font-semibold font-roundelay text-2xl ${text} delay-1000 transition-all duration-1000`}>CateTin</h1>
      </div>
    </div>
  );
}
export default LoaderFirst;
