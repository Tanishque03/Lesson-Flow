import { Home, BookOpen, Users, Settings, BookIcon } from "lucide-react";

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
    name: "Classes",
    label: "Classes",
    path: "/classes",
    icon: <BookIcon size={18} />,
  },
  {
    name: "Settings",
    label: "Settings",
    path: "/settings",
    icon: <Settings size={18} />,
  },
];