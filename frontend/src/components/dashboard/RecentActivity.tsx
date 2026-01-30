/**
 * Recent Activity Component
 * 
 * Displays a feed of recent trust verification events.
 */

"use client";

import { motion } from "framer-motion";

interface Activity {
  id: string;
  type: "allow" | "challenge" | "block";
  sessionId: string;
  score: number;
  timestamp: string;
  reason?: string;
}

// Mock data - replace with real data fetching
const activities: Activity[] = [
  {
    id: "1",
    type: "allow",
    sessionId: "sess_abc123",
    score: 92,
    timestamp: "2 minutes ago",
  },
  {
    id: "2",
    type: "challenge",
    sessionId: "sess_def456",
    score: 65,
    timestamp: "5 minutes ago",
    reason: "New device detected",
  },
  {
    id: "3",
    type: "allow",
    sessionId: "sess_ghi789",
    score: 88,
    timestamp: "12 minutes ago",
  },
  {
    id: "4",
    type: "block",
    sessionId: "sess_jkl012",
    score: 23,
    timestamp: "18 minutes ago",
    reason: "Suspicious behavior pattern",
  },
  {
    id: "5",
    type: "allow",
    sessionId: "sess_mno345",
    score: 95,
    timestamp: "25 minutes ago",
  },
];

const typeConfig = {
  allow: {
    label: "Allowed",
    color: "bg-green-100 text-green-700",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
  },
  challenge: {
    label: "Challenged",
    color: "bg-yellow-100 text-yellow-700",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
  },
  block: {
    label: "Blocked",
    color: "bg-red-100 text-red-700",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    ),
  },
};

export function RecentActivity() {
  return (
    <div className="space-y-4">
      {activities.map((activity, index) => {
        const config = typeConfig[activity.type];
        
        return (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
          >
            {/* Status Icon */}
            <div className={`p-2 rounded-full ${config.color}`}>
              {config.icon}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${config.color}`}>
                  {config.label}
                </span>
                <span className="text-xs text-gray-500">
                  Score: {activity.score}
                </span>
              </div>
              <p className="text-sm text-gray-900 truncate mt-1">
                {activity.sessionId}
              </p>
              {activity.reason && (
                <p className="text-xs text-gray-500 mt-0.5">
                  {activity.reason}
                </p>
              )}
            </div>

            {/* Timestamp */}
            <span className="text-xs text-gray-400 whitespace-nowrap">
              {activity.timestamp}
            </span>
          </motion.div>
        );
      })}

      {/* View All Link */}
      <a
        href="/dashboard/events"
        className="block text-center text-sm text-primary hover:text-primary-600 font-medium py-2"
      >
        View all activity →
      </a>
    </div>
  );
}
