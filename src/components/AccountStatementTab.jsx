import React, { useState } from "react";
import { Card, Table, Button, DatePicker, Select, Input, Tag } from "antd";
import {
  SearchIcon,
  FilterIcon,
  DownloadIcon,
  CreditCardIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  IndianRupee,
} from "lucide-react";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;
const { Option } = Select;

const AccountStatementTab = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [dateRange, setDateRange] = useState(null);

  const transactions = [
    {
      key: "1",
      date: "2024-01-15",
      description: "Salary Credit - ABC Corp",
      amount: 95000,
      type: "credit",
      category: "Salary",
      balance: 245678,
      reference: "CR240115001",
    },
    {
      key: "2",
      date: "2024-01-14",
      description: "ATM Withdrawal - Branch ATM",
      amount: 5000,
      type: "debit",
      category: "ATM",
      balance: 150678,
      reference: "DR240114001",
    },
    {
      key: "3",
      date: "2024-01-13",
      description: "Online Purchase - Amazon",
      amount: 2500,
      type: "debit",
      category: "Shopping",
      balance: 155678,
      reference: "DR240113001",
    },
    {
      key: "4",
      date: "2024-01-12",
      description: "UPI Payment - Swiggy",
      amount: 450,
      type: "debit",
      category: "Food",
      balance: 158178,
      reference: "DR240112001",
    },
    {
      key: "5",
      date: "2024-01-11",
      description: "Investment SIP - Mutual Fund",
      amount: 10000,
      type: "debit",
      category: "Investment",
      balance: 158628,
      reference: "DR240111001",
    },
    {
      key: "6",
      date: "2024-01-10",
      description: "Dividend Credit - HDFC Bank",
      amount: 1500,
      type: "credit",
      category: "Investment",
      balance: 168628,
      reference: "CR240110001",
    },
    {
      key: "7",
      date: "2024-01-09",
      description: "Electric Bill Payment",
      amount: 1200,
      type: "debit",
      category: "Utilities",
      balance: 167128,
      reference: "DR240109001",
    },
    {
      key: "8",
      date: "2024-01-08",
      description: "Online Transfer - Friend",
      amount: 3000,
      type: "debit",
      category: "Transfer",
      balance: 168328,
      reference: "DR240108001",
    },
  ];

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch =
      transaction.description
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      transaction.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || transaction.category === selectedCategory;
    const matchesType =
      selectedType === "all" || transaction.type === selectedType;

    let matchesDate = true;
    if (dateRange) {
      const transactionDate = dayjs(transaction.date);
      matchesDate =
        transactionDate.isAfter(dateRange[0].subtract(1, "day")) &&
        transactionDate.isBefore(dateRange[1].add(1, "day"));
    }

    return matchesSearch && matchesCategory && matchesType && matchesDate;
  });

  const columns = [
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      render: (date) => dayjs(date).format("DD/MM/YYYY"),
      sorter: (a, b) => dayjs(a.date).unix() - dayjs(b.date).unix(),
      responsive: ["xs", "sm", "md", "lg", "xl"],
      width: 100,
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      render: (text, record) => (
        <div>
          <div className="font-medium text-sm sm:text-base">{text}</div>
          <div className="text-xs sm:text-sm text-gray-500">
            Ref: {record.reference}
          </div>
        </div>
      ),
      responsive: ["xs", "sm", "md", "lg", "xl"],
      ellipsis: true,
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
      render: (category) => {
        const colors = {
          Salary: "green",
          ATM: "blue",
          Shopping: "orange",
          Food: "red",
          Investment: "purple",
          Utilities: "cyan",
          Transfer: "gray",
        };
        return (
          <Tag color={colors[category] || "default"} className="text-xs">
            {category}
          </Tag>
        );
      },
      responsive: ["sm", "md", "lg", "xl"],
      width: 100,
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (amount, record) => (
        <div
          className={`font-semibold text-sm sm:text-base ${
            record.type === "credit" ? "text-green-600" : "text-red-600"
          }`}
        >
          {record.type === "credit" ? (
            <ArrowUpIcon className="w-3 h-3 sm:w-4 sm:h-4 inline mr-1" />
          ) : (
            <ArrowDownIcon className="w-3 h-3 sm:w-4 sm:h-4 inline mr-1" />
          )}
          {record.type === "credit" ? "+" : "-"}₹{amount.toLocaleString()}
        </div>
      ),
      sorter: (a, b) => a.amount - b.amount,
      responsive: ["xs", "sm", "md", "lg", "xl"],
      width: 120,
    },
    {
      title: "Balance",
      dataIndex: "balance",
      key: "balance",
      render: (balance) => (
        <div className="font-semibold text-sm sm:text-base">
          ₹{balance.toLocaleString()}
        </div>
      ),
      responsive: ["md", "lg", "xl"],
      width: 120,
    },
  ];

  const totalCredit = filteredTransactions
    .filter((t) => t.type === "credit")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalDebit = filteredTransactions
    .filter((t) => t.type === "debit")
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="space-y-4 sm:space-y-6 mt-4">
      {/* Account Info */}
      <Card className="bg-gradient-to-r from-blue-600 to-blue-800 text-white border-0">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-2">
              Account Holder
            </h3>
            <p className="text-blue-100 text-sm sm:text-base">Rahul Sharma</p>
            <p className="text-blue-100 text-sm sm:text-base">
              Account: 50100123456789
            </p>
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-2">
              Branch Details
            </h3>
            <p className="text-blue-100 text-sm sm:text-base">
              HDFC Bank, Connaught Place
            </p>
            <p className="text-blue-100 text-sm sm:text-base">
              IFSC: HDFC0000001
            </p>
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-2">
              Current Balance
            </h3>
            <p className="text-xl sm:text-2xl font-bold">₹2,45,678</p>
            <p className="text-blue-100 text-sm sm:text-base">
              As of {dayjs().format("DD/MM/YYYY")}
            </p>
          </div>
        </div>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <Card className="bg-green-50 border-green-200">
          <div className="flex items-center justify-between">
            <div className="min-w-0 flex-1">
              <p className="text-xs sm:text-sm text-gray-600 truncate">
                Investment Amount
              </p>
              <p className="text-lg sm:text-2xl font-bold text-green-600">
                ₹{totalCredit.toLocaleString()}
              </p>
            </div>
            <div className="bg-green-100 p-2 sm:p-3 rounded-full flex-shrink-0">
              <IndianRupee className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="bg-blue-50 border-blue-200">
          <div className="flex items-center justify-between">
            <div className="min-w-0 flex-1">
              <p className="text-xs sm:text-sm text-gray-600 truncate">
                Market Value
              </p>
              <p className="text-lg sm:text-2xl font-bold text-blue-600">
                ₹{totalDebit.toLocaleString()}
              </p>
            </div>
            <div className="bg-blue-100 p-2 sm:p-3 rounded-full flex-shrink-0">
              <CreditCardIcon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="bg-red-50 border-red-200 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">
            <div className="min-w-0 flex-1">
              <p className="text-xs sm:text-sm text-gray-600 truncate">
                Absolute Returns
              </p>
              <p className="text-lg sm:text-2xl font-bold text-red-600">
                ₹{(totalCredit - totalDebit).toLocaleString()}
              </p>
            </div>
            <div className="bg-red-100 p-2 sm:p-3 rounded-full flex-shrink-0">
              <ArrowDownIcon className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card
        title={
          <span className="text-gray-900 dark:text-white transition-theme duration-200 ">
            Transaction Filters
          </span>
        }
        className="hover:shadow-lg duration-200  border-solid border-border-grey bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-theme dark:border-gray-700"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search
            </label>
            <Input
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              prefix={<SearchIcon className="w-4 h-4 text-gray-400" />}
              size="large"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <Select
              value={selectedCategory}
              onChange={setSelectedCategory}
              className="w-full"
              size="large"
            >
              <Option value="all">All Categories</Option>
              <Option value="Salary">Salary</Option>
              <Option value="ATM">ATM</Option>
              <Option value="Shopping">Shopping</Option>
              <Option value="Food">Food</Option>
              <Option value="Investment">Investment</Option>
              <Option value="Utilities">Utilities</Option>
              <Option value="Transfer">Transfer</Option>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Type
            </label>
            <Select
              value={selectedType}
              onChange={setSelectedType}
              className="w-full"
              size="large"
            >
              <Option value="all">All Types</Option>
              <Option value="credit">Credit</Option>
              <Option value="debit">Debit</Option>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date Range
            </label>
            <RangePicker
              value={dateRange}
              onChange={setDateRange}
              className="w-full"
              size="large"
            />
          </div>
        </div>

        <div className="flex justify-end mt-4">
          <Button
            onClick={() => {
              setSearchTerm("");
              setSelectedCategory("all");
              setSelectedType("all");
              setDateRange(null);
            }}
            icon={<FilterIcon className="w-4 h-4" />}
            size="large"
          >
            Clear Filters
          </Button>
        </div>
      </Card>

      {/* Transactions Table */}
      <Card
        title={
          <span className="text-gray-900 dark:text-white transition-theme duration-200">
            {`Transaction History (${filteredTransactions.length} transactions)`}
          </span>
        }
        className="hover:shadow-lg duration-200 border-solid border-border-grey bg-white dark:bg-gray-900 text-gray-900 dark:text-white dark:border-gray-700 transition-theme"
      >
        <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
          <Table
            columns={columns}
            dataSource={filteredTransactions}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) =>
                `${range[0]}-${range[1]} of ${total} transactions`,
              responsive: true,
            }}
            scroll={{ x: 600 }}
            size="small"
            className="min-w-full"
          />
        </div>
      </Card>
    </div>
  );
};

export default AccountStatementTab;
