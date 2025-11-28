"use client";

import { Check } from "lucide-react";

export default function PricingPage() {
  const plans = [
    {
      name: "Starter",
      price: "$19",
      period: "/month",
      description: "Perfect for small businesses just getting started",
      features: [
        "Up to 5 forms",
        "500 submissions/month",
        "Basic analytics",
        "Email notifications",
        "Standard support",
        "30-day data retention",
      ],
      cta: "Start Free Trial",
      highlighted: false,
    },
    {
      name: "Professional",
      price: "$49",
      period: "/month",
      description: "Ideal for growing businesses with advanced needs",
      features: [
        "Unlimited forms",
        "5,000 submissions/month",
        "Advanced analytics",
        "Email & SMS notifications",
        "Priority support",
        "90-day data retention",
        "Custom branding",
        "API access",
      ],
      cta: "Get Started",
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "$149",
      period: "/month",
      description: "For large organizations requiring maximum power",
      features: [
        "Unlimited forms",
        "Unlimited submissions",
        "Real-time analytics",
        "Multi-channel notifications",
        "24/7 dedicated support",
        "Unlimited data retention",
        "White-label solution",
        "Advanced API & webhooks",
        "Custom integrations",
        "SLA guarantee",
      ],
      cta: "Contact Sales",
      highlighted: false,
    },
  ];

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h1>
          <p className="text-xl text-gray-600">Choose the perfect plan for your business needs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white rounded-lg shadow-sm border-2 ${
                plan.highlighted ? "border-blue-500 relative" : "border-gray-200"
              } p-8`}
            >
              {plan.highlighted && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
              <p className="text-gray-600 mb-6">{plan.description}</p>
              <div className="mb-6">
                <span className="text-5xl font-bold text-gray-900">{plan.price}</span>
                <span className="text-gray-600">{plan.period}</span>
              </div>
              <button
                className={`w-full py-3 px-6 rounded-lg font-medium mb-8 ${
                  plan.highlighted
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                }`}
              >
                {plan.cta}
              </button>
              <ul className="space-y-4">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-blue-50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Need a custom solution?</h2>
          <p className="text-gray-600 mb-6">
            Contact our sales team for a tailored plan that fits your specific requirements
          </p>
          <button className="bg-blue-600 text-white py-3 px-8 rounded-lg font-medium hover:bg-blue-700">
            Contact Sales Team
          </button>
        </div>
      </div>
    </div>
  );
}
