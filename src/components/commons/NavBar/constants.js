import { Dashboard, Articles } from "neetoicons";

export const getNavigationItems = t => [
  {
    label: t("navigation.kanban"),
    path: "/",
    icon: Dashboard,
    exact: true,
  },
  {
    label: t("navigation.news"),
    path: "/news",
    icon: Articles,
    exact: false,
  },
];
