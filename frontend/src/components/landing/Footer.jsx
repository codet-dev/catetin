import Logo from "./Logo";
import Botol from "../../assets/images/botol.png";
import { DATAFOOTER } from "../../assets";

import { FaInstagram, FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

function Footer() {
  return (
    <footer className="px-4 mt-32 pt-16 bg-yellow-sc border-t border-lightgray">
      <Logo />

      <div className="flex gap-4 text-xl mt-4">
        <FaInstagram />
        <FaXTwitter />
        <FaGithub />
      </div>

      <div className="mt-8 grid grid-cols-2">
        {DATAFOOTER.map((data, index) => (
          <div key={index} className="mt-8">
            <h3 className="text-xl font-medium">{data.title}</h3>
            <ul className="mt-2 font-light opacity-60">
              {data.content.map((con, index) => (
                <li key={index}>
                  <a href="">{con}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <img src={Botol} alt="" className="mx-auto w-60 mt-8" />

      <p className="text-center opacity-50 font-light text-sm py-4">&copy; 2025 CateTin. CodeT Inc.</p>
    </footer>
  );
}

export default Footer;
