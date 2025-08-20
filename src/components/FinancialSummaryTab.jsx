import { Card, Button, Progress, Table } from "antd";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import {
  DownloadIcon,
  CreditCardIcon,
  TrendingUpIcon,
  TrendingDownIcon,
} from "lucide-react";

const FinancialSummaryTab = () => {
  const expenseData = [
    { name: "Food & Dining", value: 25000, color: "#3b82f6" },
    { name: "Shopping", value: 18000, color: "#10b981" },
    { name: "Transportation", value: 12000, color: "#f59e0b" },
    { name: "Entertainment", value: 8000, color: "#ef4444" },
    { name: "Bills & Utilities", value: 15000, color: "#8b5cf6" },
    { name: "Others", value: 10000, color: "#6b7280" },
  ];

  const monthlyData = [
    { month: "Jan", income: 85000, expense: 45000 },
    { month: "Feb", income: 92000, expense: 52000 },
    { month: "Mar", income: 88000, expense: 48000 },
    { month: "Apr", income: 95000, expense: 55000 },
    { month: "May", income: 89000, expense: 51000 },
    { month: "Jun", income: 98000, expense: 58000 },
  ];

  const investmentColumns = [
    {
      title: "Investment Type",
      dataIndex: "type",
      key: "type",
      responsive: ["xs", "sm", "md", "lg", "xl"],
    },
    {
      title: "Current Value",
      dataIndex: "currentValue",
      key: "currentValue",
      render: (value) => `₹${value.toLocaleString()}`,
      responsive: ["sm", "md", "lg", "xl"],
    },
    {
      title: "Invested",
      dataIndex: "investedAmount",
      key: "investedAmount",
      render: (value) => `₹${value.toLocaleString()}`,
      responsive: ["md", "lg", "xl"],
    },
    {
      title: "Returns",
      dataIndex: "returns",
      key: "returns",
      render: (value) => (
        <span className={value >= 0 ? "text-green-600" : "text-red-600"}>
          {value >= 0 ? (
            <TrendingUpIcon className="w-3 h-3 sm:w-4 sm:h-4 inline mr-1" />
          ) : (
            <TrendingDownIcon className="w-3 h-3 sm:w-4 sm:h-4 inline mr-1" />
          )}
          {value >= 0 ? "+" : ""}
          {value.toFixed(2)}%
        </span>
      ),
      responsive: ["xs", "sm", "md", "lg", "xl"],
    },
  ];

  const investmentData = [
    {
      key: "1",
      type: "Mutual Funds",
      currentValue: 125000,
      investedAmount: 100000,
      returns: 25.0,
    },
    {
      key: "2",
      type: "Fixed Deposits",
      currentValue: 52000,
      investedAmount: 50000,
      returns: 4.0,
    },
    {
      key: "3",
      type: "Stocks",
      currentValue: 78000,
      investedAmount: 85000,
      returns: -8.2,
    },
    {
      key: "4",
      type: "PPF",
      currentValue: 45000,
      investedAmount: 40000,
      returns: 12.5,
    },
  ];

  const totalInvestment = investmentData.reduce(
    (sum, item) => sum + item.currentValue,
    0
  );
  const totalInvested = investmentData.reduce(
    (sum, item) => sum + item.investedAmount,
    0
  );
  const overallReturn =
    ((totalInvestment - totalInvested) / totalInvested) * 100;

  return (
    <div className="space-y-4 sm:space-y-6 mt-4 ">
      {/* Account Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <div className="text-center">
            <CreditCardIcon className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-1 sm:mb-2 text-blue-600" />
            <p className="text-xs sm:text-sm text-gray-600 mb-1">
              Invested Amount
            </p>
            <p className="text-lg sm:text-2xl font-bold text-blue-600">
              ₹2,45,678
            </p>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <div className="text-center">
            <div className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-1 sm:mb-2 bg-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xs sm:text-sm font-bold">₹</span>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 mb-1">
              Market Value
            </p>
            <p className="text-lg sm:text-2xl font-bold text-purple-600">
              ₹{totalInvestment.toLocaleString()}
            </p>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <div className="text-center">
            <TrendingDownIcon className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-1 sm:mb-2 text-orange-600" />
            <p className="text-xs sm:text-sm text-gray-600 mb-1">
              Absolute Returns
            </p>
            <p className="text-lg sm:text-2xl font-bold text-orange-600">
              ₹58,000
            </p>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <div className="text-center">
            <TrendingUpIcon className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-1 sm:mb-2 text-green-600" />
            <p className="text-xs sm:text-sm text-gray-600 mb-1">
              Active Investments
            </p>
            <p className="text-lg sm:text-2xl font-bold text-green-600">3</p>
          </div>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6 ">
        {/* Expense Breakdown */}
        <Card
          title={
            <span className="text-gray-900 dark:text-white transition-theme duration-200">
              Expense Breakdown
            </span>
          }
          className="hover:shadow-lg duration-200 border-solid border-border-grey bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-theme"
        >
          <div className="h-48 sm:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) =>
                    window.innerWidth > 640
                      ? `${name} ${(percent * 100).toFixed(0)}%`
                      : `${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={window.innerWidth > 640 ? 80 : 60}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {expenseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Monthly Trends */}
        <Card
          title={
            <span className="text-gray-900 dark:text-white transition-theme duration-200">
              Monthly Income vs Expenses
            </span>
          }
          className="hover:shadow-lg duration-200 border-solid border-border-grey bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-theme"
        >
          <div className="h-48 sm:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={monthlyData}
                margin={{ top: 5, right: 5, left: 5, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                <Legend />
                <Bar dataKey="income" fill="#10b981" name="Income" />
                <Bar dataKey="expense" fill="#ef4444" name="Expenses" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Investment Portfolio */}
      <Card
        title={
          <span className="text-gray-900 dark:text-white transition-theme duration-200">
            Investment Portfolio
          </span>
        }
        extra={
          <div className="flex items-center space-x-2">
            <span
              className={`text-xs sm:text-sm font-medium ${
                overallReturn >= 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              Overall Return: {overallReturn >= 0 ? "+" : ""}
              {overallReturn.toFixed(2)}%
            </span>
          </div>
        }
        className="hover:shadow-lg duration-200 border-solid border-border-grey bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-theme"
      >
        <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
          <Table
            columns={investmentColumns}
            dataSource={investmentData}
            pagination={false}
            size="small"
            scroll={{ x: 400 }}
            className="mb-4 bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-theme"
            rowClassName={() =>
              "bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-theme"
            }
          />
        </div>
      </Card>

      {/* Download Statement */}
      <Card
        title={
          <span className="text-gray-900 dark:text-white transition-theme duration-200">
            Download Statement
          </span>
        }
        className="hover:shadow-lg duration-200 border-solid border-border-grey bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-theme"
      >
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between space-y-4 lg:space-y-0">
          <div className="flex-1">
            <p className="text-gray-700 mb-2 text-sm sm:text-base">
              Download your complete Statement of Account (SOA) for the selected
              period
            </p>
            <p className="text-xs sm:text-sm text-gray-500">
              Available formats: PDF | Period: Last 6 months
            </p>
          </div>
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 w-full lg:w-auto">
            <Button
              type="primary"
              icon={<DownloadIcon className="w-4 h-4" />}
              className="bg-blue-600 hover:bg-blue-700 border-blue-600 w-full sm:w-auto"
              size="large"
            >
              Download PDF
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default FinancialSummaryTab;
