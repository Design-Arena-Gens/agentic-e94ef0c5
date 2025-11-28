"use client";

import {
  LayoutDashboard,
  FileText,
  Users,
  BarChart3,
  Layout,
  CreditCard,
  Truck,
  Settings,
  Megaphone,
  Puzzle,
  Shield,
  ClipboardList
} from "lucide-react";

interface ShopifySidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export default function ShopifySidebar({ currentPage, onPageChange }: ShopifySidebarProps) {
  const menuItems = [
    { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { id: "form-builder", icon: FileText, label: "My Forms" },
    { id: "collected-leads", icon: Users, label: "Collected Leads" },
    { id: "analytics", icon: BarChart3, label: "Analytics" },
    { id: "templates", icon: Layout, label: "Templates" },
    { id: "pricing", icon: CreditCard, label: "Pricing" },
    { id: "delivery", icon: Truck, label: "Delivery Setup" },
    { id: "marketing", icon: Megaphone, label: "Marketing" },
    { id: "integrations", icon: Puzzle, label: "Integrations" },
    { id: "task-guide", icon: ClipboardList, label: "Task Manager" },
    { id: "settings", icon: Settings, label: "Settings" },
    { id: "super-admin", icon: Shield, label: "Super Admin" },
  ];

  return (
    <aside className="shopify-sidebar fixed left-0 top-0 h-screen bg-white border-r border-gray-200 overflow-y-auto">
      <div className="p-6">
        <h1 className="text-xl font-bold text-gray-900">LeadForm Pro</h1>
      </div>
      <nav className="px-3">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 mb-1 rounded-lg transition-colors ${
                isActive
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
