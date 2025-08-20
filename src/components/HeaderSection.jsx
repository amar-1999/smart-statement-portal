import { IMGS } from "../resources";
import { Layout, Button, Avatar, Dropdown, Badge } from "antd";
import {
  UserIcon,
  BellIcon,
  ShieldIcon,
  LogOutIcon,
  Sun,
  Moon,
} from "lucide-react";
import {
  setIsAuthenticated,
  setIsAuthenticationModalVisible,
} from "../store/auth.slice";
import { useDispatch } from "react-redux";
import { useTheme } from "../context/ThemeProvider";

const { Header } = Layout;

const HeaderSection = () => {
  const { theme, toggleTheme } = useTheme();

  const dispatch = useDispatch();
  const handleLogout = () => {
    dispatch(setIsAuthenticated(false));
    dispatch(setIsAuthenticationModalVisible(false));
  };

  const userMenuItems = [
    {
      key: "profile",
      label: "Profile Settings",
      icon: <UserIcon className="w-4 h-4" />,
    },
    {
      key: "security",
      label: "Security Settings",
      icon: <ShieldIcon className="w-4 h-4" />,
    },
    {
      key: "logout",
      label: "Logout",
      icon: <LogOutIcon className="w-4 h-4" />,
      onClick: handleLogout,
    },
  ];

  return (
    <Header className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-theme shadow-sm border-b border-gray-200 px-3 sm:px-6 h-16 sm:h-20">
      <div className="flex items-center justify-between h-full">
        <div className="flex items-center space-x-2 sm:space-x-4 min-w-0 flex-1">
          <div className="w-24 h-18 flex items-center justify-center ">
            <img src={IMGS.VALIDUS_LOGO} alt="Logo" className="w-4/5 h-4/5" />
          </div>
          <div className="min-w-0 flex-1 text-2xl font-medium">
            <h1>
              <span className="text-validus-red">smart</span>
              <br />
              <span className="text-validus-blue">statement</span>
            </h1>
          </div>
        </div>

        <div className="flex items-center space-x-2 sm:space-x-4 flex-shrink-0">
          {/* dark mode */}

          <button
            onClick={toggleTheme}
            className="p-2 rounded-full border-1 border-gray-300 dark:border-gray-600 transition-theme"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-yellow-400" />
            ) : (
              <Moon className="w-4 h-4 text-gray-800" />
            )}
          </button>

          <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
            <div className="flex items-center space-x-2 sm:space-x-3 cursor-pointer px-2 sm:px-3 py-1 sm:py-2 rounded-lg transition-colors">
              <Avatar
                size={window.innerWidth < 640 ? "small" : "default"}
                className="bg-validus-blue flex-shrink-0 border-1 border-validus-blue"
                icon={<UserIcon className="w-3 h-3 sm:w-4 sm:h-4" />}
              />
              <div className="hidden lg:block min-w-0">
                <p className="font-medium  text-sm truncate">Rahul Sharma</p>
              </div>
            </div>
          </Dropdown>
        </div>
      </div>
    </Header>
  );
};

export default HeaderSection;
