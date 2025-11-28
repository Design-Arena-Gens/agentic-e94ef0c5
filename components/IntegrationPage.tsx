"use client";

import { Webhook, Zap, Database, Mail, MessageSquare, FileText } from "lucide-react";

export default function IntegrationPage() {
  const integrations = [
    { name: "Zapier", icon: Zap, status: "Connected", color: "text-orange-600", bgColor: "bg-orange-50" },
    { name: "Mailchimp", icon: Mail, status: "Connected", color: "text-yellow-600", bgColor: "bg-yellow-50" },
    { name: "Slack", icon: MessageSquare, status: "Available", color: "text-purple-600", bgColor: "bg-purple-50" },
    { name: "Google Sheets", icon: FileText, status: "Available", color: "text-green-600", bgColor: "bg-green-50" },
    { name: "Salesforce", icon: Database, status: "Available", color: "text-blue-600", bgColor: "bg-blue-50" },
    { name: "HubSpot", icon: Database, status: "Available", color: "text-orange-600", bgColor: "bg-orange-50" },
  ];

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Integrations</h1>
        <p className="text-gray-600 mb-8">Connect your favorite tools and automate your workflow</p>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Webhook className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-semibold text-gray-900">Webhooks</h2>
          </div>
          <p className="text-gray-600 mb-4">
            Send form submission data to any endpoint in real-time
          </p>
          <div className="space-y-3 mb-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">https://api.example.com/webhook</p>
                <p className="text-sm text-gray-600">Contact Form → POST request</p>
              </div>
              <div className="flex gap-2">
                <button className="text-blue-600 hover:text-blue-700 font-medium">Edit</button>
                <button className="text-red-600 hover:text-red-700 font-medium">Delete</button>
              </div>
            </div>
          </div>
          <button className="text-blue-600 hover:text-blue-700 font-medium">
            + Add Webhook
          </button>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Available Integrations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {integrations.map((integration, index) => {
              const Icon = integration.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
                >
                  <div className={`${integration.bgColor} ${integration.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {integration.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    {integration.status === "Connected"
                      ? "Successfully connected and syncing"
                      : "Connect to sync your form data"}
                  </p>
                  {integration.status === "Connected" ? (
                    <div className="flex gap-2">
                      <button className="flex-1 py-2 px-4 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium">
                        Configure
                      </button>
                      <button className="flex-1 py-2 px-4 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 font-medium">
                        Disconnect
                      </button>
                    </div>
                  ) : (
                    <button className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                      Connect
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">API Access</h2>
          <p className="text-gray-600 mb-6">
            Use our RESTful API to integrate with any custom application
          </p>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                API Key
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value="sk_live_51K8xY2D5...hidden...xN8vL00xdqK"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                />
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium">
                  Copy
                </button>
                <button className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 font-medium">
                  Regenerate
                </button>
              </div>
            </div>
            <div className="flex gap-4">
              <button className="text-blue-600 hover:text-blue-700 font-medium">
                View Documentation
              </button>
              <button className="text-blue-600 hover:text-blue-700 font-medium">
                API Playground
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
