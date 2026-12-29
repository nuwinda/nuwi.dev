import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import NuwiPost from "./pages/NuwiPost";
import Horizon from "./pages/Horizon";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "services", Component: Services },
      { path: "projects", Component: Projects },
      { path: "projects/nuwipost", Component: NuwiPost },
      { path: "projects/horizon", Component: Horizon },
      { path: "contact", Component: Contact },
      { path: "*", Component: NotFound },
    ],
  },
]);
