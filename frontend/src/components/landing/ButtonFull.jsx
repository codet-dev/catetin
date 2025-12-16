import { NavLink } from "react-router-dom";

function ButtonFull({ text, type, icon, className, link }) {
  const Icon = icon;
  return (
    <NavLink to={link} className={`text-xl w-full flex justify-center items-center gap-4 py-2 rounded-lg ${type ? "bg-yellow font-medium" : "bg-white border-1 border-lightgray"} ${className}`}>
      {!type && <Icon />}
      {text}
    </NavLink>
  );
}

export default ButtonFull;
