"use client";

import { motion } from "framer-motion";

export default function LoadingSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="glass-panel p-6 sm:p-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="skeleton w-14 h-14 rounded-2xl" />
          <div className="space-y-2">
            <div className="skeleton h-6 w-40 rounded-md" />
            <div className="skeleton h-4 w-56 rounded-md" />
          </div>
        </div>
        <div className="space-y-2 text-right">
          <div className="skeleton h-8 w-32 rounded-md ml-auto" />
          <div className="skeleton h-4 w-24 rounded-md ml-auto" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-panel p-6 h-64 space-y-4">
          <div className="skeleton h-4 w-32 rounded-md" />
          <div className="skeleton h-20 w-full rounded-lg" />
          <div className="skeleton h-4 w-full rounded-md" />
          <div className="skeleton h-4 w-3/4 rounded-md" />
        </div>
        <div className="glass-panel p-6 h-64 space-y-4">
          <div className="skeleton h-4 w-32 rounded-md" />
          <div className="skeleton h-20 w-full rounded-lg" />
          <div className="skeleton h-4 w-full rounded-md" />
        </div>
        <div className="glass-panel p-6 h-64 space-y-4">
          <div className="skeleton h-4 w-32 rounded-md" />
          <div className="skeleton h-full w-full rounded-lg" />
        </div>
      </div>

      <div className="glass-panel p-6 h-56">
        <div className="skeleton h-4 w-48 rounded-md mb-4" />
        <div className="skeleton h-40 w-full rounded-lg" />
      </div>
    </motion.div>
  );
}
