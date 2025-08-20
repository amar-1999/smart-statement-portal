import React, { useState, useEffect } from "react";
import { Modal, Input, Button, message, Divider } from "antd";
import {
  LockIcon,
  SmartphoneIcon,
  FingerprintIcon,
  ShieldCheckIcon,
} from "lucide-react";
import { IMGS } from "../resources";

const AuthenticationModal = ({ visible, onAuthenticate, onCancel }) => {
  const [authMethod, setAuthMethod] = useState("otp");
  const [otp, setOtp] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleOtpVerification = async () => {
    if (!otp || otp.length !== 6) {
      message.error("Please enter a valid 6-digit OTP");
      return;
    }

    setIsLoading(true);

    // Simulate OTP verification
    setTimeout(() => {
      if (otp === "123456") {
        message.success("Authentication successful!");
        onAuthenticate();
      } else {
        const newAttempts = attempts + 1;
        setAttempts(newAttempts);

        if (newAttempts >= 3) {
          message.error(
            "Maximum authentication attempts exceeded. Please try again later."
          );
          setCountdown(300); // 5 minutes lockout
        } else {
          message.error(`Invalid OTP. ${3 - newAttempts} attempts remaining.`);
        }
      }
      setIsLoading(false);
    }, 2000);
  };

  const handleBiometricAuth = async () => {
    setIsLoading(true);

    // Simulate biometric authentication
    setTimeout(() => {
      if (navigator.credentials) {
        message.success("Biometric authentication successful!");
        onAuthenticate();
      } else {
        message.error("Biometric authentication not available on this device");
      }
      setIsLoading(false);
    }, 3000);
  };

  const resendOtp = () => {
    setCountdown(60);
    message.info("OTP has been resent to your registered mobile number");
  };

  return (
    <Modal
      title={null}
      open={visible}
      onCancel={onCancel}
      footer={null}
      width="90%"
      style={{ maxWidth: "480px" }}
      className="authentication-modal"
      maskClosable={false}
      centered
    >
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 sm:p-6 lg:p-8 rounded-lg">
        <div className="text-center mb-6 sm:mb-8">
          <div className="bg-blue-100 shadow-md w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
            <img src={IMGS.VALIDUS_ICON} alt="Logo" className="w-3/5 h-3/5" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
            Secure Authentication
          </h2>
          <p className="text-sm sm:text-base text-gray-600 px-2">
            Please verify your identity to access your banking statement
          </p>
        </div>

        <div className="flex justify-center mb-4 sm:mb-6">
          <div className="bg-white rounded-lg p-1 shadow-sm w-full max-w-xs">
            <button
              onClick={() => setAuthMethod("otp")}
              className={`w-1/2 px-3 py-2 sm:px-6 sm:py-3 rounded-md font-medium transition-all duration-200 text-sm sm:text-base ${
                authMethod === "otp"
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <SmartphoneIcon className="w-3 h-3 sm:w-4 sm:h-4 inline mr-1 sm:mr-2" />
              OTP
            </button>
            <button
              onClick={() => setAuthMethod("biometric")}
              className={`w-1/2 px-3 py-2 sm:px-6 sm:py-3 rounded-md font-medium transition-all duration-200 text-sm sm:text-base ${
                authMethod === "biometric"
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <FingerprintIcon className="w-3 h-3 sm:w-4 sm:h-4 inline mr-1 sm:mr-2" />
              Biometric
            </button>
          </div>
        </div>

        {authMethod === "otp" ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter 6-digit OTP sent to your mobile
              </label>
              <Input
                type="text"
                value={otp}
                onChange={(e) =>
                  setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                }
                placeholder="000000"
                maxLength={6}
                className="text-center text-lg font-mono h-12 sm:h-14"
                disabled={countdown > 0 || attempts >= 3}
              />
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
              <button
                onClick={resendOtp}
                disabled={countdown > 0}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium disabled:text-gray-400 order-2 sm:order-1"
              >
                {countdown > 0 ? `Resend OTP in ${countdown}s` : "Resend OTP"}
              </button>
              <span className="text-xs sm:text-sm text-gray-500 order-1 sm:order-2">
                Use test OTP: 123456
              </span>
            </div>

            <Button
              type="primary"
              size="large"
              onClick={handleOtpVerification}
              loading={isLoading}
              disabled={countdown > 0 || attempts >= 3}
              className="w-full bg-blue-600 hover:bg-blue-700 border-blue-600 h-12 sm:h-14 font-medium text-sm sm:text-base"
            >
              Verify OTP
            </Button>
          </div>
        ) : (
          <div className="text-center space-y-4 sm:space-y-6">
            <div className="bg-white rounded-lg p-6 sm:p-8 shadow-sm">
              <FingerprintIcon className="w-12 h-12 sm:w-16 sm:h-16 text-blue-600 mx-auto mb-3 sm:mb-4" />
              <p className="text-gray-700 mb-4 text-sm sm:text-base">
                Please use your device's biometric authentication to proceed
              </p>
              <Button
                type="primary"
                size="large"
                onClick={handleBiometricAuth}
                loading={isLoading}
                className="bg-blue-600 hover:bg-blue-700 border-blue-600 h-12 sm:h-14 font-medium text-sm sm:text-base px-6 sm:px-8"
              >
                Authenticate
              </Button>
            </div>
          </div>
        )}

        {attempts >= 3 && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-red-600 text-xs sm:text-sm">
              Maximum authentication attempts exceeded. Please try again after{" "}
              {Math.ceil(countdown / 60)} minutes.
            </p>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default AuthenticationModal;
