import { useSelector, useDispatch } from "react-redux";
import AuthenticationModal from "./AuthenticationModal";
import {
  setIsAuthenticated,
  setIsAuthenticationModalVisible,
} from "../store/auth.slice";
import { IMGS } from "../resources";

const LandingPage = () => {
  const dispatch = useDispatch();
  const { isAuthenticationModalVisible } = useSelector((state) => state.auth);
  const handleAuthentication = () => {
    dispatch(setIsAuthenticationModalVisible(false));
    dispatch(setIsAuthenticated(true));
  };
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="text-center w-full max-w-md">
        <div className="bg-white p-6 sm:p-8 rounded-lg shadow-lg mb-6 sm:mb-8">
          <div className="flex items-center justify-center mx-auto mb-4">
            <img src={IMGS.VALIDUS_LOGO} alt="Logo" className="w-2/5 h-2/5" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
            AIF Smart Statement
          </h1>
          <p className="text-gray-600 text-xs sm:text-base">
            Secure Digital Account Statement Experience
          </p>
          <button
            className="bg-validus-blue hover:bg-validus-blue-800 text-white px-4 py-2 rounded-md text-sm font-medium transition-all duration-30 mt-4"
            onClick={() => {
              dispatch(setIsAuthenticationModalVisible(true));
            }}
          >
            Access Statement
          </button>
        </div>
        <AuthenticationModal
          visible={isAuthenticationModalVisible}
          onAuthenticate={handleAuthentication}
          onCancel={() => dispatch(setIsAuthenticationModalVisible(false))}
        />
      </div>
    </div>
  );
};

export default LandingPage;
