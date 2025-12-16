import { NavLink } from "react-router-dom";
import ButtonFull from "./ButtonFull";

function Sidebar({ isOpen, handleSidebar }) {
  return (
    <div
      className={`z-40 h-dvh fixed top-0 right-0 w-full bg-background text-2xl px-4 py-16 flex flex-col justify-between transition-all duration-500 ${isOpen ? "" : "-translate-y-full"}`}
      onClick={handleSidebar}
    >
      <ul className="flex flex-col gap-8 mt-16">
        <li>
          <NavLink to={"/"}>Home</NavLink>
        </li>
        <li>
          <NavLink to={"/pricing"}>Pricing</NavLink>
        </li>
        <li>
          <a href="">Company</a>
        </li>
        <li>
          <a href="">Our Team</a>
        </li>
      </ul>

      <ButtonFull text="Log In" type={true} icon={""} />
    </div>
  );
}
export default Sidebar;
