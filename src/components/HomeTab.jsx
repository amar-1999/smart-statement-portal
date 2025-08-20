import { Card, Button } from "antd";
import {
  UserIcon,
  StarIcon,
  MessageCircleIcon,
  TrendingUpIcon,
} from "lucide-react";
import { greetings } from "../util/helper";

const HomeTab = () => {
  return (
    <div className="space-y-4 sm:space-y-6 mt-4">
      {/* Welcome Banner */}
      <Card className="bg-gradient-to-r from-blue-600 to-blue-800 border-0 text-white">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between space-y-4 lg:space-y-0">
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 w-full lg:w-auto">
            <div className="bg-white bg-opacity-20 p-2 sm:p-3 rounded-full">
              <UserIcon className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl sm:text-2xl font-bold mb-1">
                {greetings()} , Rahul Sharma
              </h2>
              <p className="text-blue-100 text-sm sm:text-base">
                Your personalized smart statement
              </p>
            </div>
          </div>
          <div className="text-left lg:text-right w-full lg:w-auto">
            <p className="text-xs sm:text-sm text-blue-100">Last Login</p>
            <p className="font-semibold text-sm sm:text-base">
              Today, 10:30 AM
            </p>
          </div>
        </div>
      </Card>

      <Card className="hover:shadow-lg duration-200 bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-theme">
        <div className="flex items-center space-x-3 sm:space-x-4">
          Welcome to your Smart Statement.
          <br />
          <br />
          We hope you enjoy the new statement format and look forward to
          receiving your feedback. <br /> <br />
          To provide the feedback, simply click on important information tab &
          take the survey. <br /> <br />
          Warm Regards <br /> <br />
          Validus Fintech
        </div>
      </Card>

      {/* Quick Actions */}
      <Card
        title={
          <span className="text-gray-900 dark:text-white transition-theme duration-200">
            Quick Actions
          </span>
        }
        className="hover:shadow-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-theme duration-200"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 ">
          <Button
            type="default"
            className="h-16 sm:h-20 flex flex-row items-center justify-center p-2 bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-theme"
            size="large"
          >
            <TrendingUpIcon className="w-4 h-4 sm:w-5 sm:h-5 " />
            <span className="text-xs sm:text-sm text-center leading-tight">
              View Statements
            </span>
          </Button>

          <Button
            type="default"
            className="h-16 sm:h-20 flex flex-row items-center justify-center p-2 bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-theme"
            size="large"
          >
            <StarIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-xs sm:text-sm text-center leading-tight">
              Download PDF
            </span>
          </Button>
          <Button
            type="default"
            className="h-16 sm:h-20 flex flex-row items-center justify-center p-2 bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-theme"
            size="large"
          >
            <MessageCircleIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-xs sm:text-sm text-center leading-tight">
              Contact Support
            </span>
          </Button>
          <Button
            type="default"
            className="h-16 sm:h-20 flex flex-row items-center justify-center p-2 bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-theme"
            size="large"
          >
            <UserIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-xs sm:text-sm text-center leading-tight">
              Profile Settings
            </span>
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default HomeTab;
