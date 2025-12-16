import { PiNote } from "react-icons/pi";
const icon = <PiNote />;

function CardNote({ data }) {
  return (
    <div className="relative w-36 aspect-square bg-dark1e rounded-lg overflow-hidden text-darkcd">
      <div className={`bg-dark2c w-full h-2/5 bg-cover object-center`} style={{ backgroundImage: `url(${data.image})` }}></div>
      <div className="h-3/5 mx-2 mt-6">
        <p className="text-sm font-medium">{data.title}</p>
      </div>
      <div className="absolute top-2/5 -translate-y-1/2 ml-2 text-4xl w-8 h-8 mix-blend-difference">{icon}</div>
    </div>
  );
}

export default CardNote;
