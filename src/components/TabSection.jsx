import { Tabs, Layout } from "antd";
import {
  HomeIcon,
  PieChartIcon,
  FileTextIcon,
  CreditCardIcon,
  FileVideo,
} from "lucide-react";
import HomeTab from "./HomeTab";
import FinancialSummaryTab from "./FinancialSummaryTab";
import AccountStatementTab from "./AccountStatementTab";
import ServiceChargesTab from "./ServiceChargesTab";
import AVStatementTab from "./AVStatementTab";

const { Content } = Layout;

const TabSection = () => {
  const tabItems = [
    {
      key: "home",
      label: (
        <span className="flex items-center text-xs sm:text-sm">
          <HomeIcon className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
          <span className="hidden sm:inline">Home</span>
        </span>
      ),
      children: <HomeTab />,
    },
    {
      key: "financial-summary",
      label: (
        <span className="flex items-center text-xs sm:text-sm">
          <PieChartIcon className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
          <span className="hidden sm:inline">Summary</span>
          <span className="sm:hidden">Summary</span>
        </span>
      ),
      children: <FinancialSummaryTab />,
    },
    {
      key: "account-statement",
      label: (
        <span className="flex items-center text-xs sm:text-sm">
          <FileTextIcon className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
          <span className="hidden sm:inline">Account Statement</span>
          <span className="sm:hidden">Statement</span>
        </span>
      ),
      children: <AccountStatementTab />,
    },
    {
      key: "smart-statement-flipper",
      label: (
        <span className="flex items-center text-xs sm:text-sm">
          <FileVideo className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
          <span className="hidden sm:inline">AV Smart Statement</span>
          <span className="sm:hidden">AV Statement</span>
        </span>
      ),
      children: <AVStatementTab />,
    },
    {
      key: "service-charges",
      label: (
        <span className="flex items-center text-xs sm:text-sm">
          <CreditCardIcon className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
          <span className="hidden sm:inline">Service Charges</span>
          <span className="sm:hidden">Charges</span>
        </span>
      ),
      children: <ServiceChargesTab />,
    },
  ];

  return (
    <Content className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-theme flex-1">
      <div className="mx-auto p-3">
        <Tabs
          defaultActiveKey="home"
          items={tabItems}
          className="rounded-2xl p-3 shadow-md border border-solid border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 transition-colors duration-300"
          tabBarStyle={{
            marginBottom: 0,
            paddingLeft: window.innerWidth < 640 ? "12px" : "24px",
            paddingRight: window.innerWidth < 640 ? "12px" : "24px",
            borderRadius: "12px 12px 0 0",
          }}
          size={window.innerWidth < 640 ? "small" : "default"}
        />
      </div>
    </Content>
  );
};

export default TabSection;
