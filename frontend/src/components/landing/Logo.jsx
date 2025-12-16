import { NavLink } from "react-router-dom";
import logo from "../../assets/images/logo.png";

function Logo() {
  return (
    <NavLink to={"/"} className="flex items-center gap-2">
      <img src={logo} alt="" className="w-8 h-8" />
      <h2 className="font-semibold font-roundelay text-2xl">CateTin.</h2>
    </NavLink>
  );
}

export default Logo;
