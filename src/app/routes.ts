import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import ApplyNewLicense from "./pages/ApplyNewLicense";
import RenewLicense from "./pages/RenewLicense";
import TrackApplication from "./pages/TrackApplication";
import Contact from "./pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "apply", Component: ApplyNewLicense },
      { path: "renew", Component: RenewLicense },
      { path: "track", Component: TrackApplication },
      { path: "contact", Component: Contact },
    ],
  },
]);
