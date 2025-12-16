function Login() {
  return (
    <div className="min-h-screen mx-4 flex flex-col items-center gap-10">
      <h1 className="text-2xl font-semibold mt-10">Login</h1>
      <form action="" className="flex flex-col w-full gap-4">
        <label htmlFor="email">Email</label>
        <input type="email" name="" id="email" className="border rounded-md px-2 py-2" placeholder="john@gmail.com" />

        <label htmlFor="password">Password</label>
        <input type="password" name="" id="password" className="border rounded-md px-2 py-2" placeholder="abcd123!" />

        <button type="submit" className="bg-yellow py-2 rounded-lg font-semibold">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
