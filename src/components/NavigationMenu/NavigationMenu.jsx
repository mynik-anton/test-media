import { Menu } from "antd";
import { Link, useLocation } from "react-router-dom";

export const NavigationMenu = () => {
  const location = useLocation();

  const menuItems = [
    {
      key: "newsfeed",
      label: <Link to="/newsfeed">Ручная виртуализация</Link>,
    },
    {
      key: "newsfeedlib",
      label: <Link to="/newsfeedlib">Виртуализация через библиотеку</Link>,
    },
  ];

  const selectedKey = location.pathname.startsWith("/newsfeedlib") ? "newsfeedlib" : "newsfeed";

  return <Menu theme="dark" mode="horizontal" selectedKeys={[selectedKey]} items={menuItems} />;
};
