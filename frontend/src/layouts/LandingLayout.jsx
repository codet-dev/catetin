import Navbar from "../components/landing/Navbar";
import { Outlet } from "react-router-dom";
import Footbar from "../components/landing/Footer";

function LandingLayout() {
  return (
    <div className="w-full bg-background pt-20">
      <Navbar />
      <Outlet />
      <Footbar />
    </div>
  );
}

export default LandingLayout;
