import CardNote from "../../components/user/CardNote";
import { NavLink } from "react-router-dom";

import { GoHistory } from "react-icons/go";
import { FaPlus } from "react-icons/fa6";

import { DATANOTES, DATAFOLDER } from "../../assets";
import CardFolder from "../../components/user/CardFolder";

function UserHome() {
  return (
    <main className="mx-6">
      <h2 className="font-semibold text-2xl text-center my-20">
        Good Morning!
        <br />
        Ready to start your day?
      </h2>

      <div className="w-full">
        <h3 className="flex items-center gap-2 text-sm opacity-75">
          <GoHistory /> <span>Recently Open</span>
        </h3>

        <div className="overflow-x-scroll mt-4 my-scroll">
          <div className="w-fit flex gap-4">
            {DATANOTES.map((note, index) => (
              <NavLink to={"/note"} key={note.note_id}>
                <CardNote data={note} key={index} />
              </NavLink>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full mt-8">
        <div className="flex justify-between">
          <h3 className="font-semibold text-lg">Folder</h3>
          <button type="button" className="text-xl">
            <FaPlus />
          </button>
        </div>

        <div className="mt-4">
          {DATAFOLDER.map((folder) => (
            <NavLink to={""} key={folder.id}>
              <CardFolder data={folder} />
            </NavLink>
          ))}
        </div>
      </div>
    </main>
  );
}

export default UserHome;
