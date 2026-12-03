import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe,
  Store,
  TrendingUp,
  MessageSquare,
  Package,
  Star,
  CheckCircle2,
  Sparkles,
  BarChart3,
} from 'lucide-react'

const ADMIN_URL = import.meta.env.VITE_ADMIN_URL?.trim() || 'http://localhost:3000'
const CUSTOMER_URL = import.meta.env.VITE_CUSTOMER_URL?.trim() || 'http://localhost:5173'

function GatewayNavbar({
  onNavigate,
}: {
  onNavigate: (url: string) => void
}) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
        <div
          className={`rounded-4xl transition-all duration-500 ${
            isScrolled
              ? 'glass-nav shadow-2xl shadow-slate-200/60 px-6 py-2.5'
              : 'bg-white border border-slate-100 px-6 sm:px-8 py-3.5 shadow-sm'
          }`}
        >
          <div className="flex justify-between items-center h-11">
            <a href="#top" className="flex items-center space-x-2.5 group">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 group-hover:rotate-12 transition-transform">
                <Store size={21} />
              </div>
              <span className="text-xl font-black text-slate-900 tracking-tighter font-outfit">
                Stock
                <span className="text-indigo-600 underline decoration-indigo-200 underline-offset-4 decoration-4">
                  Connect
                </span>
              </span>
            </a>

            <div className="hidden md:flex items-center space-x-1">
              <a
                href="#portals"
                className="px-4 py-2 rounded-xl text-sm font-bold text-slate-500 hover:text-indigo-600 hover:bg-slate-50 transition-all"
              >
                Portals
              </a>
              <a
                href="#ecosystem"
                className="px-4 py-2 rounded-xl text-sm font-bold text-slate-500 hover:text-indigo-600 hover:bg-slate-50 transition-all"
              >
                Ecosystem
              </a>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => onNavigate(ADMIN_URL)}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-all cursor-pointer"
              >
                Merchant Console
              </button>
              <button
                type="button"
                onClick={() => onNavigate(CUSTOMER_URL)}
                className="bg-indigo-600 text-white px-4 sm:px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer"
              >
                <span>Open Store</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

function MerchantPreview() {
  return (
    <div className="relative h-52 sm:h-56 w-full rounded-3xl bg-linear-to-br from-slate-50 via-indigo-50/40 to-purple-50/60 border border-slate-100 p-4 sm:p-5 overflow-hidden flex flex-col justify-between select-none">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-100 shadow-xs">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[11px] font-bold text-slate-700">Live POS & Inventory</span>
        </div>
        <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-50 text-purple-600 border border-purple-100 text-[10px] font-black uppercase tracking-wider">
          <Sparkles size={11} /> AI Insights
        </div>
      </div>

      {/* Mini Dashboard Cards */}
      <div className="grid grid-cols-3 gap-2.5 my-auto pt-2">
        <div className="bg-white rounded-2xl p-3 border border-slate-100 shadow-xs">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Revenue</p>
          <p className="text-sm sm:text-base font-black text-slate-900 font-outfit mt-0.5">₦4.82M</p>
          <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-600 mt-1">
            <TrendingUp size={10} /> +18.4%
          </span>
        </div>
        <div className="bg-white rounded-2xl p-3 border border-slate-100 shadow-xs">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Orders</p>
          <p className="text-sm sm:text-base font-black text-slate-900 font-outfit mt-0.5">1,284</p>
          <span className="text-[10px] font-bold text-indigo-600 mt-1 block">Synced</span>
        </div>
        <div className="bg-white rounded-2xl p-3 border border-slate-100 shadow-xs flex flex-col justify-between">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Stock</p>
          <div className="flex items-end gap-1 h-7 mt-1">
            <span className="w-1.5 h-3 bg-indigo-200 rounded-full" />
            <span className="w-1.5 h-5 bg-indigo-400 rounded-full" />
            <span className="w-1.5 h-4 bg-indigo-300 rounded-full" />
            <span className="w-1.5 h-7 bg-indigo-600 rounded-full group-hover:scale-y-110 transition-transform origin-bottom" />
            <span className="w-1.5 h-6 bg-purple-500 rounded-full" />
          </div>
        </div>
      </div>

      {/* Bottom Badge */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-200/60">
        <div className="flex items-center gap-2 text-slate-800">
          <div className="w-7 h-7 rounded-lg bg-purple-600 text-white flex items-center justify-center shadow-sm shadow-purple-200">
            <LayoutDashboard size={15} />
          </div>
          <span className="font-bold text-sm font-outfit">Business Console</span>
        </div>
        <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1">
          <BarChart3 size={13} className="text-indigo-500" /> Command Center
        </span>
      </div>
    </div>
  )
}

function CustomerPreview() {
  return (
    <div className="relative h-52 sm:h-56 w-full rounded-3xl bg-linear-to-br from-slate-50 via-blue-50/40 to-indigo-50/70 border border-slate-100 p-4 sm:p-5 overflow-hidden flex flex-col justify-between select-none">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-100 shadow-xs">
          <CheckCircle2 size={12} className="text-emerald-500" />
          <span className="text-[11px] font-bold text-slate-700">Verified Suppliers</span>
        </div>
        <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 text-amber-600 border border-amber-100 text-[10px] font-black">
          <Star size={11} className="fill-amber-400 text-amber-400" /> 4.9 Rating
        </div>
      </div>

      {/* Mini Marketplace Product Cards */}
      <div className="grid grid-cols-2 gap-3 my-auto pt-2">
        <div className="bg-white rounded-2xl p-3 border border-slate-100 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <Package size={18} />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-slate-900 truncate">Industrial Steel</p>
            <p className="text-[11px] font-black text-indigo-600 font-outfit">₦48,500</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-3 border border-slate-100 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <MessageSquare size={18} />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-slate-900 truncate">Seller Chat</p>
            <p className="text-[10px] font-bold text-emerald-600 truncate">Quote Accepted</p>
          </div>
        </div>
      </div>

      {/* Bottom Badge */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-200/60">
        <div className="flex items-center gap-2 text-slate-800">
          <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-sm shadow-indigo-200">
            <ShoppingBag size={15} />
          </div>
          <span className="font-bold text-sm font-outfit">Marketplace Hub</span>
        </div>
        <span className="text-[11px] font-bold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">
          Direct Procurement
        </span>
      </div>
    </div>
  )
}

const TRUST_FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Secure Ecosystem',
    subtitle: '100% Protected SSL & Verified',
    iconClass: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: Zap,
    title: 'Real-time Sync',
    subtitle: 'Instant POS & Stock Updates',
    iconClass: 'bg-indigo-50 text-indigo-600',
  },
  {
    icon: Globe,
    title: 'Global Marketplace',
    subtitle: 'Connecting Buyers & Suppliers',
    iconClass: 'bg-purple-50 text-purple-600',
  },
  {
    icon: MessageSquare,
    title: 'Direct Engagement',
    subtitle: 'Live Seller Chat & Tracking',
    iconClass: 'bg-amber-50 text-amber-600',
  },
]

const App = () => {
  const navigateTo = (url: string) => {
    window.location.href = url
  }

  return (
    <div id="top" className="relative min-h-screen w-full bg-[#fcfcfc] text-slate-900 overflow-x-hidden pb-16">
      {/* Subtle Ambient Background Orbs matching CustomerWeb */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-32 -left-32 w-[36rem] h-[36rem] bg-indigo-100/60 rounded-full blur-[130px]" />
        <div className="absolute top-1/3 -right-32 w-[32rem] h-[32rem] bg-purple-100/40 rounded-full blur-[130px]" />
        <div className="absolute -bottom-32 left-1/3 w-[28rem] h-[28rem] bg-slate-100/80 rounded-full blur-[120px]" />
      </div>

      <GatewayNavbar onNavigate={navigateTo} />

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-36">
        {/* Hero Header */}
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-14 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-indigo-50 rounded-full border border-indigo-100 text-indigo-600 text-xs font-black uppercase tracking-widest shadow-xs">
            <Zap size={14} className="fill-indigo-600" />
            <span>Powering Business Connectivity</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black font-outfit tracking-tight text-slate-900 leading-[1.08] mb-6">
            Stock
            <span className="text-indigo-600 underline decoration-indigo-200 underline-offset-8 decoration-4">
              Connect
            </span>{' '}
            Hub
          </h1>

          <p className="text-slate-500 text-lg sm:text-xl font-medium leading-relaxed max-w-2xl mx-auto">
            One powerful ecosystem. Two seamless experiences. Choose your pathway to manage operations or procure premium materials.
          </p>
        </motion.header>

        {/* Dual Portal Choice Cards */}
        <section
          id="portals"
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto"
        >
          {/* Merchant Dashboard Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            onClick={() => navigateTo(ADMIN_URL)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') navigateTo(ADMIN_URL)
            }}
            className="bg-white rounded-4xl p-6 sm:p-8 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-2xl hover:shadow-indigo-900/10 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer group flex flex-col"
          >
            <div className="mb-6">
              <MerchantPreview />
            </div>

            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="px-3 py-1 rounded-full bg-purple-50 text-purple-600 border border-purple-100 text-[11px] font-black uppercase tracking-wider">
                For Store Owners
              </span>
              <span className="text-xs font-bold text-slate-400">Admin Portal</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black font-outfit text-slate-900 group-hover:text-indigo-600 transition-colors mb-3">
              Merchant Dashboard
            </h2>

            <p className="text-slate-500 text-sm sm:text-base leading-relaxed mb-6 flex-grow">
              Take full control of your enterprise. Manage inventory, track sales with AI insights, launch SMS campaigns, and handle POS operations from a single command center.
            </p>

            <div className="flex flex-wrap gap-2 mb-7">
              <span className="px-3 py-1.5 bg-purple-50 text-purple-600 rounded-xl text-xs font-bold border border-purple-100">
                AI Analytics
              </span>
              <span className="px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-xl text-xs font-bold border border-indigo-100">
                POS System
              </span>
              <span className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-xl text-xs font-bold border border-blue-100">
                Inventory
              </span>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                navigateTo(ADMIN_URL)
              }}
              className="w-full py-4 bg-slate-900 group-hover:bg-indigo-600 text-white rounded-2xl font-bold text-base flex items-center justify-center gap-2 shadow-lg shadow-slate-900/10 group-hover:shadow-indigo-600/30 transition-all cursor-pointer"
            >
              <span>Enter Dashboard</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          {/* Customer Marketplace Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            onClick={() => navigateTo(CUSTOMER_URL)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') navigateTo(CUSTOMER_URL)
            }}
            className="bg-white rounded-4xl p-6 sm:p-8 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-2xl hover:shadow-indigo-900/10 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer group flex flex-col"
          >
            <div className="mb-6">
              <CustomerPreview />
            </div>

            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100 text-[11px] font-black uppercase tracking-wider">
                For Buyers & Contractors
              </span>
              <span className="text-xs font-bold text-slate-400">CustomerWeb</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black font-outfit text-slate-900 group-hover:text-indigo-600 transition-colors mb-3">
              Customer Marketplace
            </h2>

            <p className="text-slate-500 text-sm sm:text-base leading-relaxed mb-6 flex-grow">
              Discover and shop from thousands of verified businesses. Chat directly with sellers, track your orders in real-time, and enjoy a seamless secure checkout experience.
            </p>

            <div className="flex flex-wrap gap-2 mb-7">
              <span className="px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-xl text-xs font-bold border border-indigo-100">
                Direct Chat
              </span>
              <span className="px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-xl text-xs font-bold border border-emerald-100">
                Secure Payments
              </span>
              <span className="px-3 py-1.5 bg-amber-50 text-amber-600 rounded-xl text-xs font-bold border border-amber-100">
                Order Tracking
              </span>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                navigateTo(CUSTOMER_URL)
              }}
              className="w-full py-4 bg-indigo-600 group-hover:bg-indigo-700 text-white rounded-2xl font-bold text-base flex items-center justify-center gap-2 shadow-xl shadow-indigo-600/25 transition-all cursor-pointer"
            >
              <span>Start Shopping</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </section>

        {/* Trust Bar matching CustomerWeb Home */}
        <motion.section
          id="ecosystem"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="max-w-6xl mx-auto mt-14 sm:mt-16"
        >
          <div className="bg-white rounded-4xl shadow-2xl shadow-slate-200/50 p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 lg:divide-x divide-slate-100 border border-slate-100">
            {TRUST_FEATURES.map((feature) => {
              const Icon = feature.icon
              return (
                <div key={feature.title} className="flex items-center gap-4 lg:px-4 first:lg:pl-0">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${feature.iconClass}`}
                  >
                    <Icon size={22} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 font-outfit">{feature.title}</p>
                    <p className="text-xs text-slate-500 font-medium">{feature.subtitle}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </motion.section>

        {/* Dark Contrast Ecosystem Banner matching CustomerWeb Home & Wholesale */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="max-w-6xl mx-auto mt-14 sm:mt-16"
        >
          <div className="bg-slate-900 rounded-4xl p-8 sm:p-12 md:p-14 relative overflow-hidden text-center">
            <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl -translate-y-32 translate-x-32 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl translate-y-32 -translate-x-32 pointer-events-none" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/15 text-indigo-300 rounded-full text-xs font-bold uppercase tracking-widest mb-5">
                Unified Commerce Infrastructure
              </span>
              <h2 className="text-3xl sm:text-4xl font-black font-outfit text-white mb-4 leading-tight">
                Ready to elevate your commerce experience?
              </h2>
              <p className="text-slate-300 text-base sm:text-lg mb-8 leading-relaxed">
                Whether you are managing store inventory or sourcing materials at scale, StockConnect keeps every transaction fast, transparent, and synchronized.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => navigateTo(CUSTOMER_URL)}
                  className="inline-flex items-center gap-2.5 px-7 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold text-base transition-all shadow-xl shadow-indigo-600/30 cursor-pointer"
                >
                  <span>Explore Marketplace</span>
                  <ArrowRight size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo(ADMIN_URL)}
                  className="inline-flex items-center gap-2.5 px-7 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-2xl font-bold text-base transition-all cursor-pointer"
                >
                  <span>Launch Console</span>
                </button>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Footer */}
        <footer className="mt-14 pt-8 border-t border-slate-200/70 max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-400 font-medium">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <Store size={13} />
            </div>
            <span className="font-bold text-slate-700 font-outfit">StockConnect</span>
            <span>· Unified Business Gateway</span>
          </div>
          <p>© {new Date().getFullYear()} StockConnect. Built for the Next Generation of Commerce.</p>
        </footer>
      </main>
    </div>
  )
}

export default App
