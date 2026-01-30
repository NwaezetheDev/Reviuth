/**
 * Sessions Page
 * 
 * Displays trust verification sessions with filtering and search.
 */

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { formatDateTime } from "@/lib/utils/formatDate";

interface Session {
  id: string;
  userId: string;
  trustScore: number;
  decision: "allow" | "challenge" | "block";
  createdAt: string;
  lastActivity: string;
  events: number;
  ip: string;
  device: string;
}

// Mock data - replace with real API calls
const mockSessions: Session[] = [
  {
    id: "sess_abc123",
    userId: "user_001",
    trustScore: 92,
    decision: "allow",
    createdAt: "2026-01-28T10:30:00Z",
    lastActivity: "2026-01-28T14:45:00Z",
    events: 24,
    ip: "192.168.1.100",
    device: "Chrome on Windows",
  },
  {
    id: "sess_def456",
    userId: "user_002",
    trustScore: 65,
    decision: "challenge",
    createdAt: "2026-01-28T09:15:00Z",
    lastActivity: "2026-01-28T12:30:00Z",
    events: 12,
    ip: "10.0.0.55",
    device: "Safari on macOS",
  },
  {
    id: "sess_ghi789",
    userId: "user_003",
    trustScore: 23,
    decision: "block",
    createdAt: "2026-01-28T08:00:00Z",
    lastActivity: "2026-01-28T08:05:00Z",
    events: 3,
    ip: "203.0.113.50",
    device: "Unknown",
  },
];

const decisionConfig = {
  allow: { label: "Allowed", color: "bg-green-100 text-green-700" },
  challenge: { label: "Challenged", color: "bg-yellow-100 text-yellow-700" },
  block: { label: "Blocked", color: "bg-red-100 text-red-700" },
};

export default function SessionsPage() {
  const [filter, setFilter] = useState<"all" | "allow" | "challenge" | "block">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSessions = mockSessions.filter((session) => {
    const matchesFilter = filter === "all" || session.decision === filter;
    const matchesSearch =
      session.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      session.userId.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy">Sessions</h1>
          <p className="text-gray-600">
            Monitor and manage trust verification sessions
          </p>
        </div>
        <button className="btn-primary">Export Data</button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <input
              type="search"
              placeholder="Search by session ID or user ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Filter Buttons */}
          <div className="flex gap-2">
            {["all", "allow", "challenge", "block"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f as typeof filter)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === f
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sessions Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Session
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trust Score
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Decision
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Device
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Events
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Activity
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredSessions.map((session, index) => {
                const config = decisionConfig[session.decision];
                return (
                  <motion.tr
                    key={session.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-gray-50 cursor-pointer"
                  >
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-medium text-navy">
                          {session.id}
                        </p>
                        <p className="text-xs text-gray-500">{session.ip}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              session.trustScore >= 70
                                ? "bg-green-500"
                                : session.trustScore >= 40
                                ? "bg-yellow-500"
                                : "bg-red-500"
                            }`}
                            style={{ width: `${session.trustScore}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium">
                          {session.trustScore}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded-full ${config.color}`}
                      >
                        {config.label}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {session.device}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {session.events}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {formatDateTime(session.lastActivity)}
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredSessions.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No sessions found</p>
          </div>
        )}
      </div>
    </div>
  );
}
