import { useEffect } from "react";
import { ConfigProvider, Layout } from "antd";
import { useSelector, useDispatch } from "react-redux";
import {
  setIsAuthenticated,
  setIsAuthenticationModalVisible,
} from "./store/auth.slice";
import LandingPage from "./components/LandingPage";
import HeaderSection from "./components/HeaderSection";
import TabSection from "./components/TabSection";
import { FEATURES } from "./config/featureConfig";

const App = () => {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const handleLogout = () => {
    dispatch(setIsAuthenticated(false));
    dispatch(setIsAuthenticationModalVisible(false));
  };

  useEffect(() => {
    if (!FEATURES.AUTO_LOGOUT) return;

    const resetTimer = () => {
      if (isAuthenticated) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => {
          handleLogout();
          Modal.warning({
            title: "You have been logged out due to inactivity.",
            content: "Please log in again.",
          });
        }, 30 * 1000); // 30 minutes
      }
    };

    window.addEventListener("click", resetTimer);
    window.addEventListener("mousemove", resetTimer);
    window.addEventListener("keydown", resetTimer);

    return () => {
      window.removeEventListener("click", resetTimer);
      window.removeEventListener("mousemove", resetTimer);
      window.removeEventListener("keydown", resetTimer);
      clearTimeout(timeoutRef.current);
    };
  }, [isAuthenticated]);

  return (
    <>
      {isAuthenticated ? (
        <ConfigProvider
          theme={{
            token: {
              colorPrimary: "#003d6b",
              colorSuccess: "#10b981",
              colorWarning: "#f59e0b",
              colorError: "#ef4444",
              borderRadius: 8,
            },
          }}
        >
          <Layout className="min-h-screen ">
            <HeaderSection />
            <TabSection />
          </Layout>
        </ConfigProvider>
      ) : (
        <LandingPage />
      )}
    </>
  );
};

export default App;
