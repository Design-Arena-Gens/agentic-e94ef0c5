"use client";

import { FileText, Copy, Eye, Star } from "lucide-react";

export default function Templates() {
  const templates = [
    {
      name: "Contact Form",
      description: "Simple contact form with name, email, and message fields",
      category: "General",
      rating: 4.8,
      uses: 12453,
      preview: true
    },
    {
      name: "Product Inquiry",
      description: "Collect product questions with product selection and quantity",
      category: "E-commerce",
      rating: 4.9,
      uses: 8234,
      preview: true
    },
    {
      name: "Newsletter Signup",
      description: "Minimal form to capture email subscribers",
      category: "Marketing",
      rating: 4.7,
      uses: 15678,
      preview: true
    },
    {
      name: "Order Form",
      description: "Complete order form with product, variant, quantity, and shipping",
      category: "E-commerce",
      rating: 4.9,
      uses: 6789,
      preview: true
    },
    {
      name: "Event Registration",
      description: "Capture attendee information for events and webinars",
      category: "Events",
      rating: 4.6,
      uses: 4321,
      preview: true
    },
    {
      name: "Customer Feedback",
      description: "Gather customer feedback and ratings",
      category: "Support",
      rating: 4.8,
      uses: 5432,
      preview: true
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Form Templates</h1>
        <p className="text-gray-600">Start with a pre-built template and customize to your needs</p>
      </div>

      <div className="flex gap-4 mb-6">
        <select className="px-4 py-2 border border-gray-300 rounded-lg">
          <option>All Categories</option>
          <option>General</option>
          <option>E-commerce</option>
          <option>Marketing</option>
          <option>Events</option>
          <option>Support</option>
        </select>
        <input
          type="text"
          placeholder="Search templates..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="h-48 bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
              <FileText className="w-16 h-16 text-blue-600 opacity-50" />
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {template.name}
                  </h3>
                  <span className="inline-block px-2 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded">
                    {template.category}
                  </span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-4">{template.description}</p>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="font-medium">{template.rating}</span>
                </div>
                <div className="text-sm text-gray-600">
                  {template.uses.toLocaleString()} uses
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                  <Copy className="w-4 h-4" />
                  Use Template
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-blue-50 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Can't find what you need?</h2>
        <p className="text-gray-600 mb-6">
          Start from scratch and create a custom form with our drag-and-drop builder
        </p>
        <button className="bg-blue-600 text-white py-3 px-8 rounded-lg font-medium hover:bg-blue-700">
          Create Custom Form
        </button>
      </div>
    </div>
  );
}
