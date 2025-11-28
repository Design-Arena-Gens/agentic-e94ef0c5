"use client";

import { useState } from "react";
import { FormField } from "../FormBuilder";

interface SettingsPanelProps {
  selectedField: string | null;
  fields: FormField[];
  onUpdateField: (id: string, updates: Partial<FormField>) => void;
  formSettings: any;
  onUpdateFormSettings: (settings: any) => void;
}

export default function SettingsPanel({
  selectedField,
  fields,
  onUpdateField,
  formSettings,
  onUpdateFormSettings,
}: SettingsPanelProps) {
  const [activeTab, setActiveTab] = useState<"design" | "template" | "marketing" | "thankyou">("design");

  const field = fields.find((f) => f.id === selectedField);

  const tabs = [
    { id: "design" as const, label: "Design" },
    { id: "template" as const, label: "Template" },
    { id: "marketing" as const, label: "Marketing" },
    { id: "thankyou" as const, label: "Thank You Page" },
  ];

  return (
    <div className="w-80 bg-white border-l border-gray-200 overflow-y-auto">
      <div className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Settings</h2>

        {selectedField && field ? (
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-gray-700 mb-3">
              Field Settings: {field.label}
            </h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Label
              </label>
              <input
                type="text"
                value={field.label}
                onChange={(e) => onUpdateField(field.id, { label: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Placeholder
              </label>
              <input
                type="text"
                value={field.placeholder || ""}
                onChange={(e) =>
                  onUpdateField(field.id, { placeholder: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="required"
                checked={field.required}
                onChange={(e) =>
                  onUpdateField(field.id, { required: e.target.checked })
                }
                className="mr-2"
              />
              <label htmlFor="required" className="text-sm text-gray-700">
                Required field
              </label>
            </div>
            <hr className="my-6" />
          </div>
        ) : (
          <p className="text-sm text-gray-500 mb-6">
            Select a field to configure its settings
          </p>
        )}

        <div className="border-b border-gray-200 mb-4">
          <div className="flex gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-2 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {activeTab === "design" && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Background Color
              </label>
              <input
                type="color"
                value={formSettings.design.backgroundColor}
                onChange={(e) =>
                  onUpdateFormSettings({
                    ...formSettings,
                    design: { ...formSettings.design, backgroundColor: e.target.value },
                  })
                }
                className="w-full h-10 rounded border border-gray-300"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Text Color
              </label>
              <input
                type="color"
                value={formSettings.design.textColor}
                onChange={(e) =>
                  onUpdateFormSettings({
                    ...formSettings,
                    design: { ...formSettings.design, textColor: e.target.value },
                  })
                }
                className="w-full h-10 rounded border border-gray-300"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Button Color
              </label>
              <input
                type="color"
                value={formSettings.design.buttonColor}
                onChange={(e) =>
                  onUpdateFormSettings({
                    ...formSettings,
                    design: { ...formSettings.design, buttonColor: e.target.value },
                  })
                }
                className="w-full h-10 rounded border border-gray-300"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Button Text
              </label>
              <input
                type="text"
                value={formSettings.design.buttonText}
                onChange={(e) =>
                  onUpdateFormSettings({
                    ...formSettings,
                    design: { ...formSettings.design, buttonText: e.target.value },
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
          </div>
        )}

        {activeTab === "template" && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Template Name
              </label>
              <input
                type="text"
                value={formSettings.template.name}
                onChange={(e) =>
                  onUpdateFormSettings({
                    ...formSettings,
                    template: { ...formSettings.template, name: e.target.value },
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Layout
              </label>
              <select
                value={formSettings.template.layout}
                onChange={(e) =>
                  onUpdateFormSettings({
                    ...formSettings,
                    template: { ...formSettings.template, layout: e.target.value },
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              >
                <option value="single-column">Single Column</option>
                <option value="two-column">Two Column</option>
                <option value="compact">Compact</option>
              </select>
            </div>
          </div>
        )}

        {activeTab === "marketing" && (
          <div className="space-y-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="emailNotifications"
                checked={formSettings.marketing.emailNotifications}
                onChange={(e) =>
                  onUpdateFormSettings({
                    ...formSettings,
                    marketing: {
                      ...formSettings.marketing,
                      emailNotifications: e.target.checked,
                    },
                  })
                }
                className="mr-2"
              />
              <label htmlFor="emailNotifications" className="text-sm text-gray-700">
                Email Notifications
              </label>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="autoResponder"
                checked={formSettings.marketing.autoResponder}
                onChange={(e) =>
                  onUpdateFormSettings({
                    ...formSettings,
                    marketing: {
                      ...formSettings.marketing,
                      autoResponder: e.target.checked,
                    },
                  })
                }
                className="mr-2"
              />
              <label htmlFor="autoResponder" className="text-sm text-gray-700">
                Auto Responder
              </label>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Subject
              </label>
              <input
                type="text"
                value={formSettings.marketing.emailSubject}
                onChange={(e) =>
                  onUpdateFormSettings({
                    ...formSettings,
                    marketing: {
                      ...formSettings.marketing,
                      emailSubject: e.target.value,
                    },
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
          </div>
        )}

        {activeTab === "thankyou" && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Thank You Message
              </label>
              <textarea
                value={formSettings.thankYouPage.message}
                onChange={(e) =>
                  onUpdateFormSettings({
                    ...formSettings,
                    thankYouPage: {
                      ...formSettings.thankYouPage,
                      message: e.target.value,
                    },
                  })
                }
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Redirect URL (optional)
              </label>
              <input
                type="url"
                value={formSettings.thankYouPage.redirectUrl}
                onChange={(e) =>
                  onUpdateFormSettings({
                    ...formSettings,
                    thankYouPage: {
                      ...formSettings.thankYouPage,
                      redirectUrl: e.target.value,
                    },
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="showConfetti"
                checked={formSettings.thankYouPage.showConfetti}
                onChange={(e) =>
                  onUpdateFormSettings({
                    ...formSettings,
                    thankYouPage: {
                      ...formSettings.thankYouPage,
                      showConfetti: e.target.checked,
                    },
                  })
                }
                className="mr-2"
              />
              <label htmlFor="showConfetti" className="text-sm text-gray-700">
                Show Confetti Animation
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
