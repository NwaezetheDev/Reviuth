/**
 * Events Page
 * 
 * Displays trust events with detailed information and filtering.
 */

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { formatDateTime } from "@/lib/utils/formatDate";

interface TrustEvent {
  id: string;
  sessionId: string;
  type: string;
  score: number;
  decision: "allow" | "challenge" | "block";
  reason: string;
  timestamp: string;
  metadata: Record<string, string>;
}

// Mock data
const mockEvents: TrustEvent[] = [
  {
    id: "evt_001",
    sessionId: "sess_abc123",
    type: "page_view",
    score: 95,
    decision: "allow",
    reason: "Normal browsing behavior",
    timestamp: "2026-01-28T14:45:00Z",
    metadata: { page: "/dashboard", duration: "45s" },
  },
  {
    id: "evt_002",
    sessionId: "sess_def456",
    type: "form_submit",
    score: 65,
    decision: "challenge",
    reason: "New device detected",
    timestamp: "2026-01-28T12:30:00Z",
    metadata: { form: "login", attempts: "3" },
  },
  {
    id: "evt_003",
    sessionId: "sess_ghi789",
    type: "api_call",
    score: 20,
    decision: "block",
    reason: "Suspicious request pattern",
    timestamp: "2026-01-28T08:05:00Z",
    metadata: { endpoint: "/api/users", rate: "100/min" },
  },
];

const eventTypeIcons: Record<string, React.ReactNode> = {
  page_view: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  ),
  form_submit: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
  api_call: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
};

const decisionColors = {
  allow: "bg-green-100 text-green-700 border-green-200",
  challenge: "bg-yellow-100 text-yellow-700 border-yellow-200",
  block: "bg-red-100 text-red-700 border-red-200",
};

export default function EventsPage() {
  const [selectedEvent, setSelectedEvent] = useState<TrustEvent | null>(null);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-navy">Events</h1>
        <p className="text-gray-600">
          View and analyze trust verification events
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Events List */}
        <div className="lg:col-span-2 space-y-4">
          {mockEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedEvent(event)}
              className={`bg-white rounded-xl shadow-sm border p-4 cursor-pointer transition-all hover:shadow-md ${
                selectedEvent?.id === event.id
                  ? "border-primary ring-2 ring-primary/20"
                  : "border-gray-200"
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className="p-2 bg-gray-100 rounded-lg text-gray-600">
                  {eventTypeIcons[event.type] || eventTypeIcons.page_view}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-navy">{event.type}</span>
                    <span
                      className={`px-2 py-0.5 text-xs font-medium rounded-full border ${
                        decisionColors[event.decision]
                      }`}
                    >
                      {event.decision.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{event.reason}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span>Session: {event.sessionId}</span>
                    <span>Score: {event.score}</span>
                    <span>{formatDateTime(event.timestamp)}</span>
                  </div>
                </div>

                {/* Score Badge */}
                <div
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    event.score >= 70
                      ? "bg-green-100 text-green-700"
                      : event.score >= 40
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {event.score}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Event Details Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-24">
            {selectedEvent ? (
              <>
                <h3 className="text-lg font-semibold text-navy mb-4">
                  Event Details
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-gray-500 uppercase tracking-wider">
                      Event ID
                    </label>
                    <p className="font-mono text-sm">{selectedEvent.id}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 uppercase tracking-wider">
                      Type
                    </label>
                    <p className="text-sm">{selectedEvent.type}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 uppercase tracking-wider">
                      Trust Score
                    </label>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            selectedEvent.score >= 70
                              ? "bg-green-500"
                              : selectedEvent.score >= 40
                              ? "bg-yellow-500"
                              : "bg-red-500"
                          }`}
                          style={{ width: `${selectedEvent.score}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">
                        {selectedEvent.score}
                      </span>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 uppercase tracking-wider">
                      Decision Reason
                    </label>
                    <p className="text-sm">{selectedEvent.reason}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 uppercase tracking-wider">
                      Metadata
                    </label>
                    <pre className="text-xs bg-gray-50 p-2 rounded-lg overflow-x-auto">
                      {JSON.stringify(selectedEvent.metadata, null, 2)}
                    </pre>
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center text-gray-500 py-8">
                <svg
                  className="w-12 h-12 mx-auto mb-4 text-gray-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <p>Select an event to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
