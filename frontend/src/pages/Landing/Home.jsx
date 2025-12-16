import Hero from "../../assets/images/hero.png";

import ButtonFull from "../../components/landing/ButtonFull";
import { FcGoogle } from "react-icons/fc";

function Home() {
  return (
    <section className="min-h-dvh mx-4 pt-36 flex flex-col items-center">
      <img src={Hero} alt="" className="w-60" />

      <h1 className="text-5xl font-semibold text-center font-roundelay leading-14">
        Mulai Hari-Mu <br /> Disini Yuk!
      </h1>

      <p className="text-center text-sm mx-4 mt-4">Satu tempat dimana kamu bisa memulai semua harimu yang sibuk dan menyelesaikan semua harimu</p>
      <ButtonFull text={"Get CateTin Free"} type={true} className={"mt-10"} />
      <ButtonFull text={"Continue With Google"} type={false} icon={FcGoogle} className={"mt-6"} link={"/user"} />
    </section>
  );
}
export default Home;
