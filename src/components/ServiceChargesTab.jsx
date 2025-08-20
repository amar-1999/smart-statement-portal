import { useState } from "react";
import { Card, Rate, Button, Input, Select, message, Table } from "antd";
import {
  MessageCircleIcon,
  StarIcon,
  FileTextIcon,
  DownloadIcon,
} from "lucide-react";

const { TextArea } = Input;
const { Option } = Select;

const ServiceChargesTab = () => {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [category, setCategory] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const serviceCharges = [
    {
      key: "1",
      service: "SMS Alerts",
      description: "Account transaction SMS notifications",
      charge: 30,
      frequency: "Monthly",
      lastCharged: "2024-01-01",
    },
    {
      key: "2",
      service: "ATM Withdrawal",
      description: "ATM withdrawal charges (beyond free limit)",
      charge: 21,
      frequency: "Per Transaction",
      lastCharged: "2024-01-10",
    },
    {
      key: "3",
      service: "Cheque Book",
      description: "Physical cheque book issuance",
      charge: 75,
      frequency: "Per Book",
      lastCharged: "2023-12-15",
    },
    {
      key: "4",
      service: "NEFT/RTGS",
      description: "Online fund transfer charges",
      charge: 5,
      frequency: "Per Transaction",
      lastCharged: "2024-01-08",
    },
    {
      key: "5",
      service: "Annual Maintenance",
      description: "Account maintenance charges",
      charge: 500,
      frequency: "Yearly",
      lastCharged: "2024-01-01",
    },
  ];

  const columns = [
    {
      title: "Service",
      dataIndex: "service",
      key: "service",
      render: (text, record) => (
        <div>
          <div className="font-medium text-sm sm:text-base">{text}</div>
          <div className="text-xs sm:text-sm text-gray-500">
            {record.description}
          </div>
        </div>
      ),
      responsive: ["xs", "sm", "md", "lg", "xl"],
    },
    {
      title: "Charge",
      dataIndex: "charge",
      key: "charge",
      render: (charge) => (
        <span className="font-semibold text-blue-600 text-sm sm:text-base">
          ₹{charge}
        </span>
      ),
      responsive: ["xs", "sm", "md", "lg", "xl"],
      width: 80,
    },
    {
      title: "Frequency",
      dataIndex: "frequency",
      key: "frequency",
      responsive: ["sm", "md", "lg", "xl"],
      width: 120,
    },
    {
      title: "Last Charged",
      dataIndex: "lastCharged",
      key: "lastCharged",
      render: (date) => new Date(date).toLocaleDateString("en-IN"),
      responsive: ["md", "lg", "xl"],
      width: 120,
    },
  ];

  const handleSubmitFeedback = async () => {
    if (!rating || !feedback.trim()) {
      message.error("Please provide both rating and feedback");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      message.success("Thank you for your feedback! We appreciate your input.");
      setRating(0);
      setFeedback("");
      setCategory("");
      setIsSubmitting(false);
    }, 2000);
  };

  const totalCharges = serviceCharges.reduce((sum, charge) => {
    if (charge.frequency === "Monthly") return sum + charge.charge;
    if (charge.frequency === "Yearly") return sum + charge.charge / 12;
    return sum + charge.charge * 2; // Assume 2 transactions per month for per-transaction charges
  }, 0);

  return (
    <div className="space-y-4 sm:space-y-6 mt-4">
      {/* Service Charges Overview */}
      <Card className="bg-gradient-to-r from-blue-600 to-blue-800 text-white border-0">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-2">
              Service Charges
            </h3>
            <p className="text-blue-100 text-sm sm:text-base">
              Transparent pricing for all services
            </p>
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-2">
              Monthly Average
            </h3>
            <p className="text-xl sm:text-2xl font-bold">
              ₹{Math.round(totalCharges)}
            </p>
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-2">
              Last Updated
            </h3>
            <p className="text-blue-100 text-sm sm:text-base">January 2024</p>
          </div>
        </div>
      </Card>

      {/* Service Charges Table */}
      <Card
        title="Service Charges & Fees"
        extra={
          <Button
            type="primary"
            icon={<DownloadIcon className="w-4 h-4" />}
            className="bg-blue-600 hover:bg-blue-700 border-blue-600"
            size="large"
          >
            Download Schedule
          </Button>
        }
        className="hover:shadow-lg transition-shadow duration-200"
      >
        <div className="overflow-x-auto">
          <Table
            columns={columns}
            dataSource={serviceCharges}
            pagination={false}
            className="mb-4"
            size="small"
            scroll={{ x: 400 }}
          />
        </div>

        <div className="bg-gray-50 p-3 sm:p-4 rounded-lg">
          <p className="text-xs sm:text-sm text-gray-600 mb-2">
            <strong>Note:</strong> Service charges are subject to applicable
            taxes and may vary based on account type and usage.
          </p>
          <p className="text-xs sm:text-sm text-gray-600">
            For detailed information about service charges, please refer to the
            Schedule of Charges available on our website.
          </p>
        </div>
      </Card>

      {/* PDF Viewer Placeholder */}
      <Card
        title="Detailed Service Charges Document"
        className="hover:shadow-lg transition-shadow duration-200"
      >
        <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-6 sm:p-8 text-center">
          <FileTextIcon className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 text-gray-400" />
          <h3 className="text-base sm:text-lg font-semibold text-gray-700 mb-2">
            Service Charges Schedule
          </h3>
          <p className="text-gray-600 mb-4 text-sm sm:text-base">
            Complete schedule of charges for all banking services
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
            <Button
              type="primary"
              className="bg-blue-600 hover:bg-blue-700 border-blue-600 w-full sm:w-auto"
              size="large"
            >
              View PDF
            </Button>
            <Button
              type="default"
              icon={<DownloadIcon className="w-4 h-4" />}
              className="w-full sm:w-auto"
              size="large"
            >
              Download PDF
            </Button>
          </div>
        </div>
      </Card>

      {/* Feedback Section */}
      <Card
        title="Help us improve your experience"
        className="hover:shadow-lg transition-shadow duration-200"
      >
        <div className="space-y-4">
          <p className="text-gray-700 text-sm sm:text-base">
            How would you rate your experience with our Smart Statement
            platform?
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
            <Rate defaultValue={0} className="text-lg sm:text-2xl" />
            <span className="text-gray-500 text-sm sm:text-base">
              Rate your experience
            </span>
          </div>

          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            <Button
              type="primary"
              className="bg-blue-600 hover:bg-blue-700 border-blue-600 w-full sm:w-auto"
              size="large"
            >
              Submit Feedback
            </Button>
            <Button type="default" className="w-full sm:w-auto" size="large">
              Skip for now
            </Button>
          </div>
        </div>
      </Card>

      {/* Feedback Section */}
      <Card
        title="Share Your Feedback"
        extra={<StarIcon className="w-5 h-5 text-yellow-500" />}
        className="hover:shadow-lg transition-shadow duration-200"
      >
        <div className="space-y-4 sm:space-y-6">
          <div className="bg-blue-50 p-4 sm:p-6 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-2 text-sm sm:text-base">
              Help us improve our services
            </h4>
            <p className="text-blue-700 text-sm sm:text-base">
              Your feedback is valuable to us. Please let us know about your
              experience with our service charges and banking services.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Rate your overall experience
              </label>
              <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Rate
                  value={rating}
                  onChange={setRating}
                  className="text-lg sm:text-2xl"
                />
                <span className="text-gray-500 text-sm sm:text-base">
                  {rating > 0 &&
                    (rating === 1
                      ? "Poor"
                      : rating === 2
                      ? "Fair"
                      : rating === 3
                      ? "Good"
                      : rating === 4
                      ? "Very Good"
                      : "Excellent")}
                </span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Feedback Category
              </label>
              <Select
                value={category}
                onChange={setCategory}
                placeholder="Select category"
                className="w-full"
                size="large"
              >
                <Option value="service-charges">Service Charges</Option>
                <Option value="customer-service">Customer Service</Option>
                <Option value="digital-banking">Digital Banking</Option>
                <Option value="branch-experience">Branch Experience</Option>
                <Option value="product-features">Product Features</Option>
                <Option value="other">Other</Option>
              </Select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Your Feedback
            </label>
            <TextArea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Please share your thoughts, suggestions, or concerns..."
              rows={4}
              maxLength={1000}
              showCount
              size="large"
            />
          </div>

          <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-4">
            <Button
              onClick={() => {
                setRating(0);
                setFeedback("");
                setCategory("");
              }}
              className="w-full sm:w-auto"
              size="large"
            >
              Clear
            </Button>
            <Button
              type="primary"
              onClick={handleSubmitFeedback}
              loading={isSubmitting}
              icon={<MessageCircleIcon className="w-4 h-4" />}
              className="bg-blue-600 hover:bg-blue-700 border-blue-600 w-full sm:w-auto"
              size="large"
            >
              Submit Feedback
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ServiceChargesTab;
