import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import GlavniyDiv from "./GlavniyDiv";
import Header from "./Header";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />
  },
  {
    path: "/glavniy",
    element: <GlavniyDiv />
  },
  {
    path: "/header",
    element: <Header />
  }
]);

export default router;
