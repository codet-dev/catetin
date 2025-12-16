import { NavLink, useLocation } from "react-router-dom";
import { GrHomeRounded } from "react-icons/gr";
import { GoHistory } from "react-icons/go";
import { PiNotePencil } from "react-icons/pi";
import { IoSearch } from "react-icons/io5";
// import { useState } from "react";

const dataMenu = [
  {
    name: "Home",
    link: "/user",
    icon: <GrHomeRounded />,
  },
  {
    name: "History",
    link: "/history",
    icon: <GoHistory />,
  },
  {
    name: "Search",
    link: "/search",
    icon: <IoSearch />,
  },
  {
    name: "Quick Note",
    link: "/note",
    icon: <PiNotePencil />,
  },
];

function Menubar() {
  // const [isFocus, setIsFocus] = useState("");

  const location = useLocation();
  const basePath = location.pathname;
  const isSearch = basePath == "/search";

  // function hideSearch() {
  //   setIsFocus("hidden");
  // }

  return (
    <nav className="fixed bottom-0 left-0">
      {isSearch && (
        <div className="mx-4 mb-2 bg-dark1e flex gap-4 text-lg items-center py-4 px-6 rounded-xl">
          <IoSearch className={`text-2xl`} />
          <input type="text" placeholder="Search" className="focus:outline-none" />
        </div>
      )}

      <div className=" bg-dark1e w-dvw grid grid-cols-4 text-2xl">
        {dataMenu.map((data, index) => (
          <NavLink to={data.link} key={index} className={"flex place-content-center py-4"}>
            {data.icon}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default Menubar;
