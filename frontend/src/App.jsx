import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Landing from "./pages/Landing";
import SharedClip from "./pages/SharedClip";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Landing />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "/shared/:shareId",
    element: <SharedClip />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
