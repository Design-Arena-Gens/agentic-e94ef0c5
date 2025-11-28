"use client";

import { GripVertical, Plus } from "lucide-react";

interface FieldsPanelProps {
  onAddField: (type: string, label: string) => void;
}

const availableFields = [
  { type: "text", label: "Full Name" },
  { type: "text", label: "First Name" },
  { type: "text", label: "Last Name" },
  { type: "tel", label: "Phone" },
  { type: "email", label: "Email" },
  { type: "text", label: "Full Address" },
  { type: "text", label: "State/Province" },
  { type: "text", label: "City/Town" },
  { type: "text", label: "Postal Code" },
  { type: "select", label: "Product" },
  { type: "select", label: "Variant" },
  { type: "number", label: "Quantity" },
  { type: "textarea", label: "Notes/Instructions" },
  { type: "select", label: "Payment Method" },
];

export default function FieldsPanel({ onAddField }: FieldsPanelProps) {
  return (
    <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
      <div className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Fields</h2>
        <p className="text-sm text-gray-500 mb-4">
          Click to add fields to your form
        </p>
        <div className="space-y-2">
          {availableFields.map((field, index) => (
            <button
              key={index}
              onClick={() => onAddField(field.type, field.label)}
              className="w-full flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <GripVertical className="w-4 h-4 text-gray-400" />
                <span className="text-sm font-medium text-gray-700">
                  {field.label}
                </span>
              </div>
              <Plus className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
