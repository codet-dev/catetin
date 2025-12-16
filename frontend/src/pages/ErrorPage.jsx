import Footer from "../components/landing/Footer";
import Logo from "../components/landing/Logo";
import ButtonFull from "../components/landing/ButtonFull";

import errorImg from "../assets/images/error.jpg";
import { NavLink } from "react-router-dom";

function ErrorPage() {
  return (
    <>
      <div className="bg-yellow-fc w-full">
        <div className="px-4 py-12">
          <Logo />

          <div className="text-white text-center mt-16">
            <h1 className="font-extrabold text-4xl">OOPS!</h1>
            <p className="text-sm">The Page You Requested Could Not Be Found.</p>
            <img src={errorImg} alt="" className="w-full" />
          </div>

          <NavLink to={"/"}>
            <ButtonFull type={true} text={"Back to Home"} className={"mt-16"} />
          </NavLink>
        </div>

        <Footer />
      </div>
    </>
  );
}

export default ErrorPage;
