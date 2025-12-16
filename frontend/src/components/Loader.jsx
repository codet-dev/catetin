import logo from "../assets/images/logo.png";

function Loader() {
  return (
    <div className="fixed top-0 left-0 w-screen h-screen flex justify-center items-center bg-yellow-50">
      <img src={logo} className="animate-pulse" alt="" />
    </div>
  );
}

export default Loader;
