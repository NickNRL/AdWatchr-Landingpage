'use client'

import { Bell, Settings, TrendingUp, Activity } from 'lucide-react'

export default function DashboardPreview() {
  return (
    <div className="relative">
      {/* Dashboard Container */}
      <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 p-1.5 shadow-2xl backdrop-blur-xl">
        <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-6 overflow-hidden relative">
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-transparent to-teal-600/5 pointer-events-none" />

          {/* Dashboard Header */}
          <div className="relative flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center shadow-lg shadow-teal-500/30">
                <span className="text-slate-950 font-black text-xs">AW</span>
              </div>
              <span className="text-white font-bold text-lg tracking-tight">AdWatchr</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-slate-800/80 border border-slate-700 hover:border-teal-500/40 hover:bg-slate-800 transition-all flex items-center justify-center cursor-pointer group">
                <Bell className="w-4 h-4 text-slate-400 group-hover:text-amber-400 transition-colors" />
              </div>
              <div className="w-9 h-9 rounded-lg bg-slate-800/80 border border-slate-700 hover:border-teal-500/40 hover:bg-slate-800 transition-all flex items-center justify-center cursor-pointer group">
                <Settings className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="relative grid grid-cols-2 gap-4 mb-6">
            <div className="group relative p-5 rounded-xl bg-gradient-to-br from-slate-800/80 to-slate-900/40 border border-slate-700/50 hover:border-teal-500/40 hover:shadow-lg hover:shadow-teal-500/10 transition-all">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <p className="text-slate-400 text-xs mb-2 font-semibold uppercase tracking-wider">Competitors</p>
              <p className="text-3xl font-black text-white mb-1">12</p>
              <div className="flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                <p className="text-emerald-400 text-xs font-bold">3 new</p>
              </div>
            </div>
            <div className="group relative p-5 rounded-xl bg-gradient-to-br from-slate-800/80 to-slate-900/40 border border-slate-700/50 hover:border-teal-500/40 hover:shadow-lg hover:shadow-teal-500/10 transition-all">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <p className="text-slate-400 text-xs mb-2 font-semibold uppercase tracking-wider">Total Ads</p>
              <p className="text-3xl font-black text-white mb-1">1,247</p>
              <div className="flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-teal-400" />
                <p className="text-teal-400 text-xs font-bold">Active</p>
              </div>
            </div>
          </div>

          {/* Recent Changes */}
          <div className="relative mb-6">
            <h3 className="text-white font-bold mb-4 text-base flex items-center gap-2">
              <div className="w-1 h-4 bg-teal-500 rounded-full" />
              Recent Changes
            </h3>
            <div className="space-y-2.5">
              {[
                { name: 'Acme Corp', change: 'New ad detected', time: '2h ago', color: 'emerald' },
                { name: 'TechStart', change: 'Campaign removed', time: '5h ago', color: 'red' },
                { name: 'BrandX', change: 'Content updated', time: '1d ago', color: 'blue' },
              ].map((item, i) => (
                <div
                  key={i}
                  className="group relative flex items-center justify-between p-4 rounded-xl bg-gradient-to-br from-slate-800/60 to-slate-900/40 border border-slate-700/30 hover:border-teal-500/30 hover:bg-slate-800/80 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${item.color === 'emerald' ? 'bg-emerald-400' : item.color === 'red' ? 'bg-red-400' : 'bg-blue-400'} shadow-lg ${item.color === 'emerald' ? 'shadow-emerald-400/50' : item.color === 'red' ? 'shadow-red-400/50' : 'shadow-blue-400/50'}`} />
                    <div>
                      <p className="text-white text-sm font-bold">{item.name}</p>
                      <p className="text-slate-400 text-xs mt-0.5 font-medium">{item.change}</p>
                    </div>
                  </div>
                  <span className="text-slate-500 text-xs font-semibold">{item.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Chart Placeholder */}
          <div className="relative h-36 rounded-xl bg-gradient-to-br from-slate-800/60 to-slate-900/40 border border-slate-700/30 overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-transparent to-teal-600/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <Activity className="w-8 h-8 text-teal-500/30 mx-auto mb-2" />
                <div className="text-slate-500 text-xs font-semibold">Activity Chart</div>
              </div>
            </div>
            {/* Chart bars simulation */}
            <div className="absolute bottom-0 left-0 right-0 h-20 flex items-end justify-center gap-2 px-4 pb-4 opacity-20">
              {[40, 60, 45, 70, 55, 80, 65].map((height, i) => (
                <div
                  key={i}
                  className="flex-1 bg-gradient-to-t from-teal-500 to-teal-400 rounded-t"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced glow effect */}
      <div className="absolute -inset-2 bg-gradient-to-r from-teal-500 via-teal-600 to-teal-500 rounded-3xl blur-2xl opacity-20 -z-10 animate-pulse" />
      <div className="absolute -inset-1 bg-gradient-to-r from-teal-500/30 to-teal-600/30 rounded-3xl blur-xl opacity-30 -z-10" />
    </div>
  )
}
