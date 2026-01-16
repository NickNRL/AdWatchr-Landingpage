'use client'

import { useState } from 'react'
import WaitlistForm from '@/components/WaitlistForm'
import DashboardPreview from '@/components/DashboardPreview'
import StatsSection from '@/components/StatsSection'
import PricingTable, { PricingPlan, BillingCycle } from '@/components/ui/pricing-table'
import { Menu, X, RefreshCw, Search, BarChart3, Sparkles, Bell, Bookmark, Eye } from 'lucide-react'

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly')

  // Pricing plans for AdWatchr
  const pricingPlans: PricingPlan[] = [
    {
      id: 'free',
      name: 'Free',
      price: 0,
      description: 'Perfect for getting started with competitor monitoring.',
      features: [
        { id: 'f1', name: '3 competitors', included: true },
        { id: 'f2', name: 'Basic change detection', included: true },
        { id: 'f3', name: '7-day ad history', included: true },
        { id: 'f4', name: 'Email notifications', included: true },
        { id: 'f5', name: 'Ad library & collections', included: true },
        { id: 'f6', name: 'Scout Agent AI discovery', included: false },
        { id: 'f7', name: 'Unlimited history', included: false },
        { id: 'f8', name: 'Priority support', included: false },
      ],
      buttonText: 'Get Started Free',
    },
    {
      id: 'pro',
      name: 'Pro',
      price: 29,
      description: 'Scale your monitoring with AI-powered discovery and unlimited tracking.',
      features: [
        { id: 'f1', name: 'Unlimited competitors', included: true },
        { id: 'f2', name: 'Advanced change detection', included: true },
        { id: 'f3', name: 'Unlimited ad history', included: true },
        { id: 'f4', name: 'Real-time notifications', included: true },
        { id: 'f5', name: 'Ad library & collections', included: true },
        { id: 'f6', name: 'Scout Agent AI discovery', included: true },
        { id: 'f7', name: 'Weekly analytics reports', included: true },
        { id: 'f8', name: 'Priority support', included: true },
      ],
      isRecommended: true,
      buttonText: 'Start Pro Trial',
    },
    {
      id: 'lifetime',
      name: 'Lifetime',
      price: 199,
      description: 'One-time payment for lifetime access to all current and future features.',
      features: [
        { id: 'f1', name: 'Everything in Pro', included: true },
        { id: 'f2', name: 'Lifetime updates', included: true },
        { id: 'f3', name: 'Early access to new features', included: true },
        { id: 'f4', name: 'Custom Scout missions', included: true },
        { id: 'f5', name: 'API access', included: true },
        { id: 'f6', name: 'White-label exports', included: true },
        { id: 'f7', name: 'Dedicated support', included: true },
        { id: 'f8', name: 'Founder badge', included: true },
      ],
      buttonText: 'Get Lifetime Access',
      isLifetime: true,
    },
  ]

  const handleSelectPlan = (planId: string) => {
    console.log(`Plan selected: ${planId} with cycle: ${billingCycle}`)
    document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 grid-background relative overflow-hidden">
      {/* Gradient overlay */}
      <div className="fixed inset-0 gradient-overlay pointer-events-none" />

      {/* Animated gradient orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-primary/10 rounded-full blur-3xl floating-orb" style={{ animationDelay: '0s' }} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-dark/10 rounded-full blur-3xl floating-orb" style={{ animationDelay: '5s' }} />
        <div className="absolute top-1/2 right-1/3 w-72 h-72 bg-teal-light/10 rounded-full blur-3xl floating-orb" style={{ animationDelay: '10s' }} />
      </div>

      {/* Sparkle decorations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => {
          const left = (i * 13.7) % 100
          const top = (i * 23.3) % 100
          const delay = (i * 0.3) % 3
          const duration = 2 + (i % 3) * 0.5
          const isTeal = i % 2 === 0

          return (
            <div
              key={i}
              className="absolute sparkle"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`,
              }}
            >
              <div className={`w-1 h-1 rounded-full ${isTeal ? 'bg-teal-primary' : 'bg-white'}`} />
            </div>
          )
        })}
      </div>

      {/* Navigation */}
      <nav className="relative z-50 px-6 md:px-12 py-6 flex items-center">
        {/* Logo */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center shadow-lg shadow-teal-500/20">
            <span className="text-slate-950 font-black text-sm">AW</span>
          </div>
          <span className="text-white font-semibold text-xl">
            <span className="text-slate-400">Ad</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-primary to-teal-light">Watchr</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center justify-center flex-1">
          <div className="flex items-center gap-1 px-4 py-2 rounded-full bg-slate-900/80 border border-slate-800 backdrop-blur-sm">
            <a href="#home" className="relative flex items-center justify-center gap-2 px-3 py-1 text-white text-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-teal-primary" />
              <span>Home</span>
            </a>
            <a href="#features" className="px-3 py-1 text-slate-300 hover:text-white transition-colors text-sm">Features</a>
            <a href="#how-it-works" className="px-3 py-1 text-slate-300 hover:text-white transition-colors text-sm">How It Works</a>
            <a href="#pricing" className="px-3 py-1 text-slate-300 hover:text-white transition-colors text-sm">Pricing</a>
            <a href="#faq" className="px-3 py-1 text-slate-300 hover:text-white transition-colors text-sm">FAQ</a>
          </div>
        </div>

        {/* Get Started Button */}
        <div className="hidden md:flex items-center flex-shrink-0 ml-6">
          <a
            href="#waitlist"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-teal-500 to-teal-600 text-white font-bold hover:from-teal-400 hover:to-teal-500 transition-all text-sm whitespace-nowrap shadow-lg shadow-teal-500/20"
          >
            Get Started
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white ml-auto"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-slate-950 p-6">
          <div className="flex flex-col gap-6 mt-20">
            <a href="#features" className="text-slate-300 text-lg" onClick={() => setMobileMenuOpen(false)}>Features</a>
            <a href="#how-it-works" className="text-slate-300 text-lg" onClick={() => setMobileMenuOpen(false)}>How It Works</a>
            <a href="#pricing" className="text-slate-300 text-lg" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
            <a href="#faq" className="text-slate-300 text-lg" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
            <a
              href="#waitlist"
              onClick={(e) => {
                e.preventDefault()
                setMobileMenuOpen(false)
                document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="mt-4 px-6 py-3 rounded-lg bg-gradient-to-r from-teal-500 to-teal-600 text-white font-bold text-center"
            >
              Get Started
            </a>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section id="home" className="relative z-10 px-6 md:px-12 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div className="space-y-8">
              {/* Tagline Pill */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/20 border border-teal-500/30 relative overflow-hidden glow-pill">
                <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                <span className="text-sm text-teal-300 relative z-10 font-medium">AI-Powered Competitor Intelligence</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-teal-500/20 to-transparent animate-shimmer" />
              </div>

              {/* Headline */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight">
                <span className="text-white">Track Every </span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-teal-300">
                  Competitor Ad
                </span>
                <span className="text-white"> Automatically</span>
              </h1>

              {/* Description */}
              <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-xl font-medium">
                Monitor Facebook & Instagram ads from your competitors in real-time.
                Get instant alerts on new campaigns, creative changes, and market trends.
                Let our <span className="text-teal-400 font-bold">Scout Agent AI</span> discover competitors you didn't know existed.
              </p>

              {/* Waitlist Form */}
              <div id="waitlist" className="pt-4">
                <WaitlistForm />
              </div>

              {/* Social Proof */}
              <div className="flex items-center gap-4 pt-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 border-2 border-slate-900 flex items-center justify-center">
                      <span className="text-xs font-bold text-slate-400">{String.fromCharCode(64 + i)}</span>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-slate-400 font-medium">
                  <span className="text-white font-bold">500+</span> marketers on the waitlist
                </p>
              </div>
            </div>

            {/* Right: Dashboard Preview */}
            <div className="relative">
              <DashboardPreview />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsSection />

      {/* Features Preview Section */}
      <section id="features" className="relative z-10 px-6 md:px-12 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
              Everything You Need to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-teal-300 to-teal-400">
                Dominate Your Market
              </span>
            </h2>
            <p className="text-slate-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-medium">
              From automated monitoring to AI-powered competitor discovery, AdWatchr gives you the unfair advantage you need.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                title: 'Scout Agent AI',
                description: 'Our AI autonomously discovers new competitors in your industry. Set up missions and let Scout find advertisers you never knew existed.',
                icon: Sparkles,
                iconColor: 'text-teal-400',
                gradient: 'from-teal-500/20 to-emerald-500/10',
                badge: 'NEW',
              },
              {
                title: 'Real-Time Monitoring',
                description: 'Track competitor ads 24/7 with our Chrome extension. Get instant alerts when new ads launch or existing ones change.',
                icon: RefreshCw,
                iconColor: 'text-blue-400',
                gradient: 'from-blue-500/20 to-cyan-500/10',
              },
              {
                title: 'Change Detection',
                description: 'Never miss a creative update. We detect headline changes, copy updates, new images, and removed campaigns automatically.',
                icon: Search,
                iconColor: 'text-amber-400',
                gradient: 'from-amber-500/20 to-orange-500/10',
              },
              {
                title: 'Ad Library & Collections',
                description: 'Save and organize competitor ads into collections. Build your swipe file of winning creatives for inspiration.',
                icon: Bookmark,
                iconColor: 'text-rose-400',
                gradient: 'from-rose-500/20 to-pink-500/10',
              },
              {
                title: 'Analytics Dashboard',
                description: 'See which competitors are most active, track ad trends over time, and identify patterns in successful campaigns.',
                icon: BarChart3,
                iconColor: 'text-emerald-400',
                gradient: 'from-emerald-500/20 to-green-500/10',
              },
              {
                title: 'Smart Notifications',
                description: 'Get alerts via email, push, or in-app. Customize what you want to be notified about and when.',
                icon: Bell,
                iconColor: 'text-violet-400',
                gradient: 'from-violet-500/20 to-purple-500/10',
              },
            ].map((feature, i) => {
              const IconComponent = feature.icon
              return (
                <div
                  key={i}
                  className="group relative p-8 rounded-2xl bg-gradient-to-br from-slate-900/80 via-slate-900/60 to-slate-900/80 border border-slate-800/50 hover:border-teal-500/50 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/10 overflow-hidden backdrop-blur-sm"
                >
                  {/* Animated gradient background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`} />

                  {/* Badge */}
                  {feature.badge && (
                    <div className="absolute top-4 right-4 px-2 py-1 rounded-full bg-teal-500/20 border border-teal-500/30">
                      <span className="text-xs font-bold text-teal-400">{feature.badge}</span>
                    </div>
                  )}

                  {/* Icon container */}
                  <div className={`relative mb-6 w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-slate-700/50 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                    <IconComponent className={`w-8 h-8 ${feature.iconColor} group-hover:scale-110 transition-transform duration-300`} strokeWidth={2} />
                  </div>

                  {/* Title */}
                  <h3 className="relative text-xl font-bold text-white mb-3 group-hover:text-teal-300 transition-colors duration-300">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="relative text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors duration-300 font-medium text-sm">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="relative z-10 px-6 md:px-12 py-24 border-y border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              How It <span className="text-teal-400">Works</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto font-medium">
              Get started in minutes with our simple 3-step process
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Add Competitors',
                description: 'Paste Facebook Ad Library URLs or let Scout Agent discover competitors in your industry automatically.',
              },
              {
                step: '02',
                title: 'Install Extension',
                description: 'Our Chrome extension monitors ads in the background while you browse. No manual checking required.',
              },
              {
                step: '03',
                title: 'Get Insights',
                description: 'Receive real-time alerts, analyze trends, and build your swipe file of winning ad creatives.',
              },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="text-6xl font-black text-slate-800 mb-4">{item.step}</div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400 font-medium">{item.description}</p>
                {i < 2 && (
                  <div className="hidden md:block absolute top-8 right-0 w-1/3 h-0.5 bg-gradient-to-r from-teal-500/50 to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative z-10 px-6 md:px-12 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Simple, Transparent <span className="text-teal-400">Pricing</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto font-medium">
              Start free, upgrade when you need more. No hidden fees, cancel anytime.
            </p>
          </div>

          <PricingTable
            plans={pricingPlans}
            billingCycle={billingCycle}
            onSelect={handleSelectPlan}
            onCycleChange={setBillingCycle}
            activePlanId={pricingPlans[1].id}
          />
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative z-10 px-6 md:px-12 py-24 border-t border-slate-800">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Frequently Asked <span className="text-teal-400">Questions</span>
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: 'What is Scout Agent?',
                a: 'Scout Agent is our AI-powered competitor discovery tool. You set up missions with keywords and industries, and Scout automatically finds and suggests new competitors to track.',
              },
              {
                q: 'How does the Chrome extension work?',
                a: 'Our extension runs quietly in the background when you visit Facebook Ad Library. It captures ad data and syncs it to your dashboard automatically - no manual work required.',
              },
              {
                q: 'Is this compliant with Facebook\'s terms?',
                a: 'Yes! We only access publicly available data from the Meta Ad Library, which Facebook provides for transparency. We don\'t scrape private data or use any unauthorized methods.',
              },
              {
                q: 'Can I cancel anytime?',
                a: 'Absolutely. No contracts, no cancellation fees. You can downgrade or cancel your subscription at any time from your account settings.',
              },
              {
                q: 'What happens to my data if I cancel?',
                a: 'Your data is retained for 30 days after cancellation. You can export your ad library and collections at any time before deletion.',
              },
            ].map((faq, i) => (
              <div key={i} className="rounded-2xl bg-slate-900/50 border border-slate-800 p-6 hover:border-teal-500/30 transition-colors">
                <h3 className="text-lg font-bold text-white mb-2">{faq.q}</h3>
                <p className="text-slate-400 font-medium">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 px-6 md:px-12 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Ready to Outsmart Your <span className="text-teal-400">Competition</span>?
          </h2>
          <p className="text-slate-400 text-lg mb-8 font-medium">
            Join 500+ marketers already on the waitlist. Be the first to know when we launch.
          </p>
          <div className="max-w-md mx-auto">
            <WaitlistForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-6 md:px-12 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center shadow-lg shadow-teal-500/20">
                <span className="text-slate-950 font-black text-xs">AW</span>
              </div>
              <span className="text-slate-400 font-medium">
                <span className="text-slate-500">Ad</span>
                <span className="text-teal-400">Watchr</span> © 2024
              </span>
            </div>
            <div className="flex gap-6 text-slate-400 text-sm font-medium">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
