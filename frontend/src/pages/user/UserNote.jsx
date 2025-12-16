function UserNote() {
  return (
    <main className="mx-4">
      <div className="border-b pt-8 pb-4">
        <h2 className="text-3xl font-semibold focus:outline-none" contentEditable suppressContentEditableWarning>
          Title
        </h2>
        <table className="mt-4 text-darkcd text-xs border-separate border-spacing-y-2">
          <tbody>
            <tr>
              <td>Created</td>
              <td className="pl-8">30 July 2025 11:00 PM</td>
            </tr>
            <tr>
              <td>Folder</td>
              <td className="pl-8">
                <span className="bg-yellow text-dark px-2 py-0.5 rounded font-medium">All notes</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="w-full pt-8 focus:outline-none" contentEditable suppressContentEditableWarning>
        Content
      </div>
    </main>
  );
}

export default UserNote;
