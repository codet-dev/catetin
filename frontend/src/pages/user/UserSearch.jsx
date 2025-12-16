import { NavLink } from "react-router-dom";
import { DATANOTES } from "../../assets/index";
import CardNoteLong from "../../components/user/CardNoteLong";

function UserSearch() {
  return (
    <div className="mt-4">
      <h3 className="px-6 border-b border-neutral-500 py-4 font-medium">Today</h3>
      <div className="">
        {DATANOTES.map((data) => (
          <NavLink to={"/note"} key={data.note_id}>
            <CardNoteLong data={data} />
          </NavLink>
        ))}
      </div>
    </div>
  );
}

export default UserSearch;
