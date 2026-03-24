import { Home, BookOpen, Users, Settings } from "lucide-react";

export const routesConfig = [
  {
    name: "Dashboard",
    label: "Home",
    path: "/",
    icon: <Home size={18} />,
  },
  {
    name: "Subjects",
    label: "Subjects",
    path: "/subjects",
    icon: <BookOpen size={18} />,
  },
  {
    name: "Users",
    label: "Users",
    path: "/users",
    icon: <Users size={18} />,
  },
  {
    name: "Settings",
    label: "Settings",
    path: "/settings",
    icon: <Settings size={18} />,
  },
];