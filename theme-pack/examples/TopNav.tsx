import React from 'react'
export default function TopNav() {
  return (
    <div className="w-full brand-gradient text-white rounded-xl px-4 py-3 mb-6" style={{ boxShadow: 'var(--shadow-m)' }}>
      <div className="flex items-center justify-between">
        <div className="font-semibold">InkMeter · Script Intelligence Dashboard</div>
        <div className="opacity-90 text-sm">Overview</div>
      </div>
    </div>
  )
}
