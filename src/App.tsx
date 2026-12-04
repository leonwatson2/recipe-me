import "./App.css";
import "./index.css";

import { RouterProvider } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { router } from "./routes.tsx";

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Analytics />
      <footer className={"h-128 bg-brown mt-40"}></footer>
    </>
  );
}

export default App;
