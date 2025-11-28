"use client";

import { TrendingUp, Users, FileText, BarChart3, DollarSign, Mail } from "lucide-react";

export default function Dashboard() {
  const stats = [
    { label: "Total Forms", value: "24", icon: FileText, color: "bg-blue-500" },
    { label: "Total Leads", value: "1,847", icon: Users, color: "bg-green-500" },
    { label: "Conversion Rate", value: "68%", icon: TrendingUp, color: "bg-purple-500" },
    { label: "Revenue", value: "$12,450", icon: DollarSign, color: "bg-yellow-500" },
  ];

  const recentForms = [
    { name: "Contact Form", leads: 234, status: "Active", lastSubmission: "2 min ago" },
    { name: "Product Inquiry", leads: 189, status: "Active", lastSubmission: "15 min ago" },
    { name: "Newsletter Signup", leads: 456, status: "Active", lastSubmission: "1 hour ago" },
    { name: "Demo Request", leads: 89, status: "Paused", lastSubmission: "3 hours ago" },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your forms.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Forms</h2>
          <div className="space-y-3">
            {recentForms.map((form, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{form.name}</h3>
                  <p className="text-sm text-gray-500">{form.leads} leads</p>
                </div>
                <div className="text-right">
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded ${
                    form.status === "Active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                  }`}>
                    {form.status}
                  </span>
                  <p className="text-xs text-gray-500 mt-1">{form.lastSubmission}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <button className="w-full flex items-center gap-3 p-4 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg transition-colors">
              <FileText className="w-5 h-5" />
              <span className="font-medium">Create New Form</span>
            </button>
            <button className="w-full flex items-center gap-3 p-4 bg-green-50 hover:bg-green-100 text-green-700 rounded-lg transition-colors">
              <Users className="w-5 h-5" />
              <span className="font-medium">View All Leads</span>
            </button>
            <button className="w-full flex items-center gap-3 p-4 bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-lg transition-colors">
              <BarChart3 className="w-5 h-5" />
              <span className="font-medium">View Analytics</span>
            </button>
            <button className="w-full flex items-center gap-3 p-4 bg-yellow-50 hover:bg-yellow-100 text-yellow-700 rounded-lg transition-colors">
              <Mail className="w-5 h-5" />
              <span className="font-medium">Email Campaign</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
