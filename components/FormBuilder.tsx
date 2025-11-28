"use client";

import { useState } from "react";
import { DndContext, DragEndEvent, closestCenter } from "@dnd-kit/core";
import { arrayMove, SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import FieldsPanel from "./FormBuilder/FieldsPanel";
import FormPreview from "./FormBuilder/FormPreview";
import SettingsPanel from "./FormBuilder/SettingsPanel";

export interface FormField {
  id: string;
  type: string;
  label: string;
  required: boolean;
  placeholder?: string;
  options?: string[];
}

export default function FormBuilder() {
  const [formFields, setFormFields] = useState<FormField[]>([]);
  const [selectedField, setSelectedField] = useState<string | null>(null);
  const [formSettings, setFormSettings] = useState({
    design: {
      backgroundColor: "#ffffff",
      textColor: "#000000",
      buttonColor: "#3b82f6",
      buttonText: "Submit",
    },
    template: {
      name: "Default Template",
      layout: "single-column",
    },
    marketing: {
      emailNotifications: true,
      autoResponder: false,
      emailSubject: "Thank you for your submission",
    },
    thankYouPage: {
      message: "Thank you for submitting the form!",
      redirectUrl: "",
      showConfetti: false,
    },
  });

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setFormFields((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const addField = (fieldType: string, label: string) => {
    const newField: FormField = {
      id: `field-${Date.now()}`,
      type: fieldType,
      label,
      required: false,
      placeholder: `Enter ${label.toLowerCase()}`,
    };
    setFormFields([...formFields, newField]);
  };

  const removeField = (id: string) => {
    setFormFields(formFields.filter((field) => field.id !== id));
    if (selectedField === id) {
      setSelectedField(null);
    }
  };

  const updateField = (id: string, updates: Partial<FormField>) => {
    setFormFields(
      formFields.map((field) =>
        field.id === id ? { ...field, ...updates } : field
      )
    );
  };

  return (
    <div className="h-screen flex bg-gray-50">
      <FieldsPanel onAddField={addField} />

      <div className="flex-1 overflow-y-auto">
        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={formFields.map((f) => f.id)} strategy={verticalListSortingStrategy}>
            <FormPreview
              fields={formFields}
              onRemoveField={removeField}
              onSelectField={setSelectedField}
              selectedField={selectedField}
              formSettings={formSettings}
            />
          </SortableContext>
        </DndContext>
      </div>

      <SettingsPanel
        selectedField={selectedField}
        fields={formFields}
        onUpdateField={updateField}
        formSettings={formSettings}
        onUpdateFormSettings={setFormSettings}
      />
    </div>
  );
}
