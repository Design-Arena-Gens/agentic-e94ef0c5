"use client";

import { useState } from "react";
import ShopifySidebar from "@/components/ShopifySidebar";
import FormBuilder from "@/components/FormBuilder";
import Dashboard from "@/components/Dashboard";
import PricingPage from "@/components/PricingPage";
import DeliverySetup from "@/components/DeliverySetup";
import SettingsPage from "@/components/SettingsPage";
import MarketingOptions from "@/components/MarketingOptions";
import IntegrationPage from "@/components/IntegrationPage";
import SuperAdminPanel from "@/components/SuperAdminPanel";
import TaskManagerGuide from "@/components/TaskManagerGuide";
import CollectedLeads from "@/components/CollectedLeads";
import Analytics from "@/components/Analytics";
import Templates from "@/components/Templates";

export default function Home() {
  const [currentPage, setCurrentPage] = useState("dashboard");

  return (
    <div className="flex min-h-screen bg-gray-50">
      <ShopifySidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="main-content flex-1">
        {currentPage === "dashboard" && <Dashboard />}
        {currentPage === "form-builder" && <FormBuilder />}
        {currentPage === "pricing" && <PricingPage />}
        {currentPage === "delivery" && <DeliverySetup />}
        {currentPage === "settings" && <SettingsPage />}
        {currentPage === "marketing" && <MarketingOptions />}
        {currentPage === "integrations" && <IntegrationPage />}
        {currentPage === "super-admin" && <SuperAdminPanel />}
        {currentPage === "task-guide" && <TaskManagerGuide />}
        {currentPage === "collected-leads" && <CollectedLeads />}
        {currentPage === "analytics" && <Analytics />}
        {currentPage === "templates" && <Templates />}
      </main>
    </div>
  );
}
