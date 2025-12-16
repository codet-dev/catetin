import { FaPlus } from "react-icons/fa6";
import { BsThreeDots } from "react-icons/bs";

function CardFolder({ data }) {
  return (
    <div className="flex justify-between py-2 font-medium">
      <div className="flex gap-2">
        <span>{data.icon}</span>
        <span>{data.name}</span>
      </div>
      <div className="flex justify-between gap-4 text-xl">
        <BsThreeDots />
        <FaPlus />
      </div>
    </div>
  );
}

export default CardFolder;
