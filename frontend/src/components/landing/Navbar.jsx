import { useState } from "react";

import Logo from "./Logo";
import Sidebar from "./Sidebar";

function Navbar() {
  // const [translate, setTranslate] = useState("translate-x-full");
  const [isOpen, setIsOpen] = useState(false);

  function handleSidebar() {
    setIsOpen((isOpen) => !isOpen);
  }

  return (
    <>
      <header className="w-full px-4 z-50 fixed top-0 bg-background">
        <nav className="flex justify-between items-center py-6">
          <Logo />
          <div className="w-[2rem] h-[2rem] grid grid-flow-col grid-rows-6 gap-0.5 transition-all duration-500" onClick={handleSidebar}>
            <div className={`border-2 rounded ${isOpen ? "row-span-4 transition-all duration-500" : "row-span-6"} `}></div>
            {isOpen && <div className="border-2 rounded row-span-2"></div>}
            <div className="border-2 rounded row-span-4"></div>
            <div className="border-2 rounded row-span-2"></div>
          </div>
        </nav>
      </header>
      {<Sidebar isOpen={isOpen} handleSidebar={handleSidebar} />}
    </>
  );
}

export default Navbar;
