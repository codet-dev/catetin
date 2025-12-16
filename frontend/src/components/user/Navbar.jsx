import { NavLink, useLocation, useNavigate } from "react-router-dom";
import logo from "../../assets/images/logo.png";

import { GrPrevious } from "react-icons/gr";
import { SlMenu } from "react-icons/sl";
import { useState } from "react";
import { IoSettingsOutline, IoLogOutOutline } from "react-icons/io5";

const pageTitle = {
  "/user": "Home",
  "/history": "History",
  "/note": "Note",
  "/search": "Looking for something?",
  "/newnote": "New Note",
};

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const location = useLocation();
  const basePath = location.pathname;

  const isHome = basePath == "/user";

  function handleSideBar() {
    setIsOpen((isOpen) => !isOpen);
  }
  function handleBack() {
    navigate(-1);
  }

  return (
    <header className="fixed top-0 left-0 px-4 py-4 border-t border-b bg-dark w-screen z-40">
      <div className="flex items-center gap-4">
        {!isHome && (
          <button onClick={handleBack}>
            <GrPrevious className="text-xl" />
          </button>
        )}
        {isHome && <SlMenu className="text-xl" onClick={handleSideBar} />}
        <img src={logo} alt="" className="w-8 h-8" />
        <h1 className="">{pageTitle[basePath]}</h1>
      </div>

      <div className={`fixed top-0 left-0 h-dvh w-full ${isOpen ? "" : "-translate-x-full"} transition-all duration-500`} onClick={handleSideBar}>
        <div className="bg-dark2c w-2/3 h-full flex flex-col justify-between pb-12">
          <div className="bg-dark1e p-4 flex gap-4">
            <img src={logo} alt="" className="w-8 h-8" />
            <div className="leading-4">
              <h3 className="font-medium">User's CateTin</h3>
              <span className="text-xs text-darkcd">Free Plan Member</span>
            </div>
          </div>
          <div className="mx-4">
            <p className="flex gap-2 items-center py-2">
              <IoSettingsOutline /> <span>Settings</span>
            </p>
            <p className="flex gap-2 items-center py-2">
              <IoLogOutOutline className="text-lg" /> <span>Log out</span>
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
