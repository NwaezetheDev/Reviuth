/**
 * Billing Page
 * 
 * Manage subscription and billing information.
 * Requires ADMIN role or higher.
 */

"use client";

import { motion } from "framer-motion";

export default function BillingPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-navy">Billing</h1>
        <p className="text-gray-600">
          Manage your subscription and billing information
        </p>
      </div>

      {/* Current Plan */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h2 className="text-lg font-semibold text-navy">Pro Plan</h2>
              <span className="px-2 py-0.5 text-xs font-medium bg-primary/10 text-primary rounded-full">
                Active
              </span>
            </div>
            <p className="text-gray-600">
              $99/month &bull; Billed monthly &bull; Next billing: Feb 1, 2026
            </p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
              Change Plan
            </button>
            <button className="btn-primary">Manage Subscription</button>
          </div>
        </div>
      </div>

      {/* Usage Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <h3 className="text-sm font-medium text-gray-500 mb-2">
            Sessions This Month
          </h3>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-navy">12,847</span>
            <span className="text-gray-500 mb-1">/ 50,000</span>
          </div>
          <div className="mt-3 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full"
              style={{ width: "25.7%" }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">25.7% of monthly limit</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <h3 className="text-sm font-medium text-gray-500 mb-2">
            API Calls This Month
          </h3>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-navy">245K</span>
            <span className="text-gray-500 mb-1">/ 1M</span>
          </div>
          <div className="mt-3 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full"
              style={{ width: "24.5%" }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">24.5% of monthly limit</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <h3 className="text-sm font-medium text-gray-500 mb-2">
            Team Members
          </h3>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-navy">5</span>
            <span className="text-gray-500 mb-1">/ 10</span>
          </div>
          <div className="mt-3 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-green-500 rounded-full"
              style={{ width: "50%" }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">50% of team limit</p>
        </motion.div>
      </div>

      {/* Payment Method */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-navy mb-4">Payment Method</h2>
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-4">
            <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-400 rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold">VISA</span>
            </div>
            <div>
              <p className="font-medium text-navy">Visa ending in 4242</p>
              <p className="text-sm text-gray-500">Expires 12/2027</p>
            </div>
          </div>
          <button className="text-primary hover:text-primary-600 font-medium text-sm">
            Update
          </button>
        </div>
      </div>

      {/* Billing History */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-navy mb-4">Billing History</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <th className="pb-3">Date</th>
                <th className="pb-3">Description</th>
                <th className="pb-3">Amount</th>
                <th className="pb-3">Status</th>
                <th className="pb-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {[
                { date: "Jan 1, 2026", desc: "Pro Plan - Monthly", amount: "$99.00", status: "Paid" },
                { date: "Dec 1, 2025", desc: "Pro Plan - Monthly", amount: "$99.00", status: "Paid" },
                { date: "Nov 1, 2025", desc: "Pro Plan - Monthly", amount: "$99.00", status: "Paid" },
              ].map((invoice, i) => (
                <tr key={i}>
                  <td className="py-3 text-sm text-gray-900">{invoice.date}</td>
                  <td className="py-3 text-sm text-gray-600">{invoice.desc}</td>
                  <td className="py-3 text-sm text-gray-900">{invoice.amount}</td>
                  <td className="py-3">
                    <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
                      {invoice.status}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button className="text-primary hover:text-primary-600 text-sm font-medium">
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
