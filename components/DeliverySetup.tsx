"use client";

import { Package, Truck, MapPin, DollarSign } from "lucide-react";

export default function DeliverySetup() {
  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Delivery Setup</h1>
        <p className="text-gray-600 mb-8">Configure your delivery options and shipping zones</p>

        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <Truck className="w-6 h-6 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900">Shipping Methods</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">Standard Shipping</h3>
                  <p className="text-sm text-gray-600">5-7 business days</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">$5.99</p>
                  <label className="inline-flex items-center mt-1">
                    <input type="checkbox" defaultChecked className="form-checkbox" />
                    <span className="ml-2 text-sm text-gray-600">Enabled</span>
                  </label>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">Express Shipping</h3>
                  <p className="text-sm text-gray-600">2-3 business days</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">$12.99</p>
                  <label className="inline-flex items-center mt-1">
                    <input type="checkbox" defaultChecked className="form-checkbox" />
                    <span className="ml-2 text-sm text-gray-600">Enabled</span>
                  </label>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">Next Day Delivery</h3>
                  <p className="text-sm text-gray-600">1 business day</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">$24.99</p>
                  <label className="inline-flex items-center mt-1">
                    <input type="checkbox" className="form-checkbox" />
                    <span className="ml-2 text-sm text-gray-600">Enabled</span>
                  </label>
                </div>
              </div>
            </div>
            <button className="mt-4 text-blue-600 hover:text-blue-700 font-medium">
              + Add Shipping Method
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <MapPin className="w-6 h-6 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900">Shipping Zones</h2>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-medium text-gray-900">Domestic (United States)</h3>
                  <span className="text-sm text-green-600 font-medium">Active</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">All 50 states</p>
                <p className="text-sm text-gray-700">3 shipping methods available</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-medium text-gray-900">International</h3>
                  <span className="text-sm text-gray-500 font-medium">Inactive</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">Worldwide shipping</p>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                  Configure
                </button>
              </div>
            </div>
            <button className="mt-4 text-blue-600 hover:text-blue-700 font-medium">
              + Add Shipping Zone
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <DollarSign className="w-6 h-6 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900">Free Shipping Rules</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum Order Amount
                </label>
                <input
                  type="number"
                  placeholder="0.00"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div className="flex items-center">
                <input type="checkbox" id="freeShipping" className="form-checkbox" />
                <label htmlFor="freeShipping" className="ml-2 text-sm text-gray-700">
                  Enable free shipping for orders over specified amount
                </label>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <Package className="w-6 h-6 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900">Package Settings</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Default Package Weight (kg)
                </label>
                <input
                  type="number"
                  placeholder="1.0"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Length (cm)
                  </label>
                  <input type="number" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Width (cm)
                  </label>
                  <input type="number" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Height (cm)
                  </label>
                  <input type="number" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-4">
            <button className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
              Cancel
            </button>
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
