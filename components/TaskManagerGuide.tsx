"use client";

import { CheckCircle2, Circle, Clock } from "lucide-react";

export default function TaskManagerGuide() {
  const tasks = [
    {
      title: "Install Shopify App",
      status: "completed",
      description: "Install the LeadForm Pro app from Shopify App Store",
      time: "5 minutes"
    },
    {
      title: "Connect Your Store",
      status: "completed",
      description: "Authenticate and connect your Shopify store",
      time: "2 minutes"
    },
    {
      title: "Create Your First Form",
      status: "in-progress",
      description: "Use the form builder to create a lead capture form",
      time: "10 minutes"
    },
    {
      title: "Customize Design",
      status: "pending",
      description: "Match the form design to your brand",
      time: "5 minutes"
    },
    {
      title: "Configure Notifications",
      status: "pending",
      description: "Set up email notifications for new submissions",
      time: "3 minutes"
    },
    {
      title: "Embed Form on Store",
      status: "pending",
      description: "Add the form to your product or landing page",
      time: "5 minutes"
    },
    {
      title: "Set Up Integrations",
      status: "pending",
      description: "Connect with your CRM or email marketing tools",
      time: "10 minutes"
    },
    {
      title: "Test Submission Flow",
      status: "pending",
      description: "Submit a test form and verify everything works",
      time: "5 minutes"
    },
  ];

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Setup Guide & Task Manager</h1>
        <p className="text-gray-600 mb-8">
          Follow these steps to get your lead form up and running
        </p>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <div className="flex items-center gap-3 mb-3">
            <Clock className="w-6 h-6 text-blue-600" />
            <h2 className="text-lg font-semibold text-blue-900">Setup Progress</h2>
          </div>
          <div className="mb-4">
            <div className="flex justify-between text-sm text-blue-700 mb-2">
              <span>2 of 8 tasks completed</span>
              <span>25%</span>
            </div>
            <div className="w-full bg-blue-200 rounded-full h-3">
              <div className="bg-blue-600 h-3 rounded-full" style={{ width: "25%" }}></div>
            </div>
          </div>
          <p className="text-sm text-blue-700">
            Estimated time remaining: ~40 minutes
          </p>
        </div>

        <div className="space-y-4">
          {tasks.map((task, index) => (
            <div
              key={index}
              className={`bg-white rounded-lg shadow-sm border-2 p-6 ${
                task.status === "completed"
                  ? "border-green-200 bg-green-50"
                  : task.status === "in-progress"
                  ? "border-blue-300"
                  : "border-gray-200"
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="mt-1">
                  {task.status === "completed" ? (
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  ) : (
                    <Circle className={`w-6 h-6 ${task.status === "in-progress" ? "text-blue-600" : "text-gray-400"}`} />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className={`text-lg font-semibold ${
                      task.status === "completed"
                        ? "text-green-900"
                        : task.status === "in-progress"
                        ? "text-blue-900"
                        : "text-gray-900"
                    }`}>
                      {task.title}
                    </h3>
                    <span className="text-sm text-gray-600 flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {task.time}
                    </span>
                  </div>
                  <p className={`text-sm mb-4 ${
                    task.status === "completed"
                      ? "text-green-700"
                      : "text-gray-600"
                  }`}>
                    {task.description}
                  </p>
                  {task.status === "in-progress" && (
                    <div className="flex gap-3">
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                        Continue
                      </button>
                      <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium">
                        Skip for Now
                      </button>
                    </div>
                  )}
                  {task.status === "pending" && (
                    <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium">
                      Start Task
                    </button>
                  )}
                  {task.status === "completed" && (
                    <p className="text-sm text-green-600 font-medium">✓ Completed</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Need Help?</h2>
          <div className="space-y-3">
            <button className="w-full text-left p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
              <h3 className="font-medium text-gray-900 mb-1">📖 View Documentation</h3>
              <p className="text-sm text-gray-600">Comprehensive guides and tutorials</p>
            </button>
            <button className="w-full text-left p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
              <h3 className="font-medium text-gray-900 mb-1">💬 Contact Support</h3>
              <p className="text-sm text-gray-600">Get help from our support team</p>
            </button>
            <button className="w-full text-left p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
              <h3 className="font-medium text-gray-900 mb-1">🎥 Watch Video Tutorials</h3>
              <p className="text-sm text-gray-600">Step-by-step video guides</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
