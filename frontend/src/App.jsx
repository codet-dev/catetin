import { RouterProvider } from "react-router-dom";
import { appRouter } from "./routers/appRouter";

function App() {
  return (
    <>
      <div className="App">
        <RouterProvider router={appRouter}></RouterProvider>
      </div>
    </>
  );
}

export default App;
