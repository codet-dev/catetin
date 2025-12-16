import { useState } from "react";

function Signup() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3000/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ username, password, name }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Signup gagal");
      }

      const data = await res.json();
      setMessage(`Signup berhasil untuk user: ${data.username}`);
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="min-h-screen mx-4 flex flex-col items-center gap-10">
      <h1 className="text-2xl font-semibold mt-10">Signup</h1>
      <form action="" className="flex flex-col w-full gap-4" onSubmit={handleSignup}>
        <label htmlFor="name">Nama</label>
        <input type="text" value={name} id="name" className="border rounded-md px-2 py-2" placeholder="john@gmail.com" required onChange={(e) => setName(e.target.value)} />

        <label htmlFor="username">Email</label>
        <input type="text" value={username} id="username" className="border rounded-md px-2 py-2" placeholder="john@gmail.com" required onChange={(e) => setUsername(e.target.value)} />

        <label htmlFor="password">Password</label>
        <input type="password" value={password} id="password" className="border rounded-md px-2 py-2" placeholder="abcd123!" required onChange={(e) => setPassword(e.target.value)} />

        <button type="submit" className="bg-yellow py-2 rounded-lg font-semibold">
          Signup
        </button>
      </form>

      {message && <p className="text-center text-sm text-gray-700">{message}</p>}
    </div>
  );
}

export default Signup;
