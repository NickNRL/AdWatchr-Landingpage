'use client'

import { Zap, BarChart3, Users, RefreshCw } from 'lucide-react'

export default function StatsSection() {
  const stats = [
    {
      value: '99.9%',
      label: 'Uptime',
      icon: Zap,
      iconColor: 'text-amber-400',
      iconBg: 'bg-gradient-to-br from-amber-400/20 to-amber-500/10',
      borderColor: 'border-amber-400/30',
      glowColor: 'shadow-amber-400/20'
    },
    {
      value: '10k+',
      label: 'Ads Tracked',
      icon: BarChart3,
      iconColor: 'text-emerald-400',
      iconBg: 'bg-gradient-to-br from-emerald-400/20 to-emerald-500/10',
      borderColor: 'border-emerald-400/30',
      glowColor: 'shadow-emerald-400/20'
    },
    {
      value: '500+',
      label: 'Active Users',
      icon: Users,
      iconColor: 'text-blue-400',
      iconBg: 'bg-gradient-to-br from-blue-400/20 to-blue-500/10',
      borderColor: 'border-blue-400/30',
      glowColor: 'shadow-blue-400/20'
    },
    {
      value: '24/7',
      label: 'Monitoring',
      icon: RefreshCw,
      iconColor: 'text-teal-400',
      iconBg: 'bg-gradient-to-br from-teal-400/20 to-teal-500/10',
      borderColor: 'border-teal-400/30',
      glowColor: 'shadow-teal-400/20'
    },
  ]

  return (
    <section className="relative z-10 px-6 md:px-12 py-24 border-y border-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, i) => {
            const IconComponent = stat.icon
            return (
              <div
                key={i}
                className="group relative p-6 md:p-8 rounded-2xl bg-gradient-to-br from-slate-900/80 via-slate-900/60 to-slate-900/80 border border-slate-800/50 hover:border-teal-500/40 backdrop-blur-sm transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/10 overflow-hidden"
              >
                {/* Animated gradient overlay */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br from-teal-500/0 via-teal-500/0 to-teal-500/0 group-hover:from-teal-500/10 group-hover:via-teal-500/5 group-hover:to-transparent transition-all duration-500 opacity-0 group-hover:opacity-100`} />

                {/* Subtle pattern overlay */}
                <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500" style={{
                  backgroundImage: 'radial-gradient(circle at 50% 50%, white 1px, transparent 1px)',
                  backgroundSize: '20px 20px'
                }} />

                {/* Icon with enhanced styling */}
                <div className={`relative mb-5 w-14 h-14 md:w-16 md:h-16 rounded-2xl ${stat.iconBg} ${stat.borderColor} border-2 flex items-center justify-center shadow-lg ${stat.glowColor} group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className={`w-7 h-7 md:w-8 md:h-8 ${stat.iconColor} drop-shadow-lg`} strokeWidth={2.5} />
                </div>

                {/* Value with gradient text */}
                <div className="relative mb-2">
                  <div className="text-4xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-slate-300 tracking-tight">
                    {stat.value}
                  </div>
                </div>

                {/* Label with better typography */}
                <div className="relative text-slate-400 text-xs md:text-sm font-bold uppercase tracking-[0.15em]">
                  {stat.label}
                </div>

                {/* Decorative corner accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-teal-500/0 to-transparent rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
