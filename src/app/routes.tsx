import { createBrowserRouter } from "react-router";
import { Root } from "./pages/Root";
import { Home } from "./pages/Home";
import { Rooms } from "./pages/Rooms";
import { Services } from "./pages/Services";
import { Booking } from "./pages/Booking";
import { Contacts } from "./pages/Contacts";
import { Design } from "./pages/Design";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "rooms", Component: Rooms },
      { path: "services", Component: Services },
      { path: "booking", Component: Booking },
      { path: "contacts", Component: Contacts },
      { path: "design", Component: Design },
    ],
  },
]);