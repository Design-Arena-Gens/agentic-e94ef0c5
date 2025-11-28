"use client";

import { TrendingUp, Eye, Users, MousePointer } from "lucide-react";

export default function Analytics() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics</h1>
        <p className="text-gray-600">Track your form performance and conversion metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Eye className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-sm text-green-600 font-medium">+12.5%</span>
          </div>
          <p className="text-sm text-gray-600 mb-1">Total Views</p>
          <p className="text-2xl font-bold text-gray-900">24,567</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-sm text-green-600 font-medium">+8.2%</span>
          </div>
          <p className="text-sm text-gray-600 mb-1">Submissions</p>
          <p className="text-2xl font-bold text-gray-900">1,847</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <span className="text-sm text-green-600 font-medium">+3.8%</span>
          </div>
          <p className="text-sm text-gray-600 mb-1">Conversion Rate</p>
          <p className="text-2xl font-bold text-gray-900">7.52%</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-yellow-100 p-3 rounded-lg">
              <MousePointer className="w-6 h-6 text-yellow-600" />
            </div>
            <span className="text-sm text-red-600 font-medium">-2.1%</span>
          </div>
          <p className="text-sm text-gray-600 mb-1">Avg. Completion Time</p>
          <p className="text-2xl font-bold text-gray-900">2:34</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Submissions Over Time</h2>
          <div className="h-64 flex items-end justify-between gap-2">
            {[45, 52, 38, 65, 48, 75, 68, 55, 72, 80, 67, 85].map((height, i) => (
              <div key={i} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full bg-blue-500 rounded-t hover:bg-blue-600 transition-colors cursor-pointer"
                  style={{ height: `${height}%` }}
                ></div>
                <span className="text-xs text-gray-600 mt-2">
                  {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Top Performing Forms</h2>
          <div className="space-y-4">
            {[
              { name: "Contact Form", submissions: 456, rate: "8.2%" },
              { name: "Product Inquiry", submissions: 389, rate: "7.8%" },
              { name: "Demo Request", submissions: 234, rate: "9.1%" },
              { name: "Newsletter Signup", submissions: 567, rate: "12.4%" },
              { name: "Support Request", submissions: 201, rate: "6.5%" },
            ].map((form, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">{form.name}</span>
                    <span className="text-sm text-gray-600">{form.submissions} submissions</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: form.rate }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-700">{form.rate}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Traffic Sources</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-blue-50 rounded-lg">
            <p className="text-3xl font-bold text-blue-600 mb-2">42%</p>
            <p className="text-gray-700">Direct Traffic</p>
          </div>
          <div className="text-center p-6 bg-green-50 rounded-lg">
            <p className="text-3xl font-bold text-green-600 mb-2">28%</p>
            <p className="text-gray-700">Organic Search</p>
          </div>
          <div className="text-center p-6 bg-purple-50 rounded-lg">
            <p className="text-3xl font-bold text-purple-600 mb-2">18%</p>
            <p className="text-gray-700">Social Media</p>
          </div>
          <div className="text-center p-6 bg-yellow-50 rounded-lg">
            <p className="text-3xl font-bold text-yellow-600 mb-2">12%</p>
            <p className="text-gray-700">Referrals</p>
          </div>
        </div>
      </div>
    </div>
  );
}
