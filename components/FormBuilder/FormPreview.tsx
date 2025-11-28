"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Settings, Trash2 } from "lucide-react";
import { FormField } from "../FormBuilder";

interface FormPreviewProps {
  fields: FormField[];
  onRemoveField: (id: string) => void;
  onSelectField: (id: string) => void;
  selectedField: string | null;
  formSettings: any;
}

function SortableField({
  field,
  onRemove,
  onSelect,
  isSelected,
}: {
  field: FormField;
  onRemove: () => void;
  onSelect: () => void;
  isSelected: boolean;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: field.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`relative p-4 bg-white border-2 rounded-lg mb-3 ${
        isSelected ? "border-blue-500" : "border-gray-200"
      } hover:border-blue-300 transition-colors`}
    >
      <div className="flex items-start gap-3">
        <button
          {...attributes}
          {...listeners}
          className="mt-2 cursor-grab active:cursor-grabbing"
        >
          <GripVertical className="w-5 h-5 text-gray-400" />
        </button>
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          {field.type === "textarea" ? (
            <textarea
              placeholder={field.placeholder}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={4}
            />
          ) : field.type === "select" ? (
            <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>Select {field.label}</option>
              {field.options?.map((opt, i) => (
                <option key={i}>{opt}</option>
              ))}
            </select>
          ) : (
            <input
              type={field.type}
              placeholder={field.placeholder}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          )}
        </div>
        <div className="flex gap-2 mt-2">
          <button
            onClick={onSelect}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <Settings className="w-4 h-4 text-gray-600" />
          </button>
          <button
            onClick={onRemove}
            className="p-1 hover:bg-red-50 rounded"
          >
            <Trash2 className="w-4 h-4 text-red-600" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function FormPreview({
  fields,
  onRemoveField,
  onSelectField,
  selectedField,
  formSettings,
}: FormPreviewProps) {
  return (
    <div className="p-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Form Preview</h2>
          <p className="text-gray-600">
            Drag fields to reorder, click settings to configure
          </p>
        </div>

        <div
          className="p-8 rounded-lg shadow-sm"
          style={{
            backgroundColor: formSettings.design.backgroundColor,
            color: formSettings.design.textColor,
          }}
        >
          {fields.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">
                Add fields from the left panel to start building your form
              </p>
            </div>
          ) : (
            <>
              {fields.map((field) => (
                <SortableField
                  key={field.id}
                  field={field}
                  onRemove={() => onRemoveField(field.id)}
                  onSelect={() => onSelectField(field.id)}
                  isSelected={selectedField === field.id}
                />
              ))}
              <button
                className="w-full py-3 px-6 rounded-lg font-medium text-white mt-6"
                style={{ backgroundColor: formSettings.design.buttonColor }}
              >
                {formSettings.design.buttonText}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
