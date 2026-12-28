import { Button } from "neetoui";
import { useTranslation } from "react-i18next";
import { useHistory, useLocation } from "react-router-dom";

import { getNavigationItems } from "./constants";

const NavigationItems = () => {
  const { t } = useTranslation();
  const history = useHistory();
  const location = useLocation();

  const navigationItems = getNavigationItems(t);

  return (
    <div className="flex flex-col gap-3">
      {navigationItems.map(({ label, path, icon: Icon, exact }) => {
        const isActive = exact
          ? location.pathname === path
          : location.pathname.startsWith(path);

        return (
          <Button
            block
            icon={Icon}
            key={path}
            label={label}
            size="large"
            style={isActive ? "primary" : "text"}
            onClick={() => history.push(path)}
          />
        );
      })}
    </div>
  );
};

export default NavigationItems;
