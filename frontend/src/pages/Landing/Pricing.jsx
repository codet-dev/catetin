import { DATAPRICING } from "../../assets";

import ButtonFull from "../../components/landing/ButtonFull";
import Logo from "../../components/landing/Logo";

function Pricing() {
  return (
    <main className="mx-4 pt-36 flex flex-col items-center gap-8">
      <h1 className="font-roundelay text-4xl">Pricing</h1>

      <div className="font-roundelay bg-gray-300 rounded-full px-1 py-2">
        <a href="" className="px-6 py-2 bg-white rounded-full">
          Pay Monthly
        </a>
        <a href="" className="px-8 py-2 rounded-full">
          Pay Yearly
        </a>
      </div>

      <div className="flex flex-col gap-4 font-roundelay">
        {DATAPRICING.map((data, index) => (
          <div key={index} className="border rounded-2xl p-8 pb-16 bg-white">
            <h3 className="text-2xl font-semibold">{data.name}</h3>
            <h4 className="text-3xl font-semibold mt-2">
              US${data.priceMonth}
              <span className="text-sm font-light opacity-60"> per month</span>{" "}
            </h4>
            <p className="mt-1 mb-2">{data.note}</p>
            <ButtonFull text={data.button} type={true} />
            <ul className="mt-8">
              {data.features.map((feature, index) => (
                <li key={index} className="mt-2">
                  {feature}
                </li>
              ))}
            </ul>
            <div className="px-8 py-4 mt-8 bg-gray-300 w-fit rounded-lg">
              <div className="flex">
                <Logo /> <span className="text-2xl font-medium ml-4">AI</span>
              </div>
              <p className="text-xs text-end mt-2 opacity-60 font-light">{data.trial}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
export default Pricing;
