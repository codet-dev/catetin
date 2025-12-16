import { Outlet } from "react-router-dom";
import Navbar from "../components/user/Navbar";
import Menubar from "../components/user/Menubar";

function UserLayout() {
  return (
    <div className="w-screen bg-dark text-white min-h-dvh pt-16">
      <Navbar />
      <Outlet />
      <Menubar />
    </div>
  );
}

export default UserLayout;
