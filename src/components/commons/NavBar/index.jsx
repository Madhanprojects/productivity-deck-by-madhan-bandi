import { Typography } from "neetoui";
import { useTranslation } from "react-i18next";

import NavigationItems from "./NavigationItems";

const NavBar = () => {
  const { t } = useTranslation();

  return (
    <div className="sticky top-0 flex h-screen w-60 shrink-0 flex-col border-r border-gray-200 bg-white px-4 py-6">
      <div className="mb-12 px-3">
        <Typography className="text-blue-600" style="h3" weight="bold">
          {t("app.name")}
        </Typography>
      </div>
      <NavigationItems />
    </div>
  );
};

export default NavBar;
