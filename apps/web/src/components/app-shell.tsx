'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import {
  Bell,
  BriefcaseBusiness,
  ChevronDown,
  CircleGauge,
  FileChartColumn,
  Menu,
  Settings,
  ShieldCheck,
  TrendingUp,
  Users,
  WalletCards,
  X,
} from 'lucide-react'

const primaryNavigation = [
  { label: 'Executive Command Centre', href: '/', icon: CircleGauge },
  { label: 'Company Portfolio', href: '/company-portfolio', icon: BriefcaseBusiness },
  { label: 'Financial Intelligence', href: '/financial-intelligence', icon: WalletCards },
  { label: 'Revenue Intelligence', href: '/revenue-intelligence', icon: TrendingUp },
  { label: 'Sales Management', href: '/sales-management', icon: FileChartColumn },
  { label: 'Customer Management', href: '/customer-management', icon: Users },
  { label: 'Workforce Management', href: '/workforce-management', icon: Users },
  { label: 'Operations Management', href: '/operations-management', icon: Settings },
]

const secondaryNavigation = [
  { label: 'Strategic Planning', href: '/strategic-planning', icon: ShieldCheck },
  { label: 'Risk Management', href: '/risk-management', icon: ShieldCheck },
  { label: 'Reports and Analytics', href: '/reports-analytics', icon: FileChartColumn },
  { label: 'Data Integrations', href: '/data-integrations', icon: Settings },
  { label: 'Notifications', href: '/notifications', icon: Bell },
  { label: 'System Administration', href: '/system-administration', icon: Settings },
]

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  const logout = async () => {
    const apiBaseUrl =
      process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1'
    await fetch(`${apiBaseUrl.replace(/\/$/, '')}/auth/logout`, {
      method: 'POST',
      credentials: 'include',
      headers: { Origin: window.location.origin },
    }).catch(() => undefined)
    window.location.assign('/login')
  }

  if (pathname === '/login') {
    return <>{children}</>
  }

  const navigation = (
    <>
      <div className="px-4 pb-5 pt-2">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl px-2 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
        >
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-teal-500 text-sm font-black text-navy-950 shadow-[0_8px_24px_rgba(0,168,150,0.18)]">
            GC
          </div>
          <div>
            <p className="text-sm font-bold tracking-wide text-white">GCIC Intelligence Centre</p>
            <p className="text-[11px] text-slate-500">Executive Intelligence</p>
          </div>
        </Link>
      </div>

      <nav aria-label="Main navigation" className="flex-1 space-y-6 overflow-y-auto px-3">
        <NavigationGroup items={primaryNavigation} pathname={pathname} />
        <NavigationGroup label="Planning" items={secondaryNavigation} pathname={pathname} />
      </nav>

      <div className="m-3 rounded-xl border border-slate-800 bg-slate-900/70 p-3">
        <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500">Data status</p>
        <div className="mt-2 flex items-center gap-2 text-xs text-slate-300">
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          Synthetic demonstration
        </div>
      </div>
    </>
  )

  return (
    <div className="min-h-screen bg-[#0D111A] text-slate-100">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-68 flex-col border-r border-slate-800/90 bg-[#10151f] lg:flex">
        {navigation}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            aria-label="Close navigation"
            className="absolute inset-0 bg-black/70"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 flex w-71.5 flex-col border-r border-slate-800 bg-[#10151f] shadow-2xl">
            <button
              aria-label="Close navigation"
              className="absolute right-3 top-3 rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
              onClick={() => setMobileOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>
            {navigation}
          </aside>
        </div>
      )}

      <div className="lg:pl-68">
        <header className="sticky top-0 z-30 flex h-18 items-center justify-between border-b border-slate-800/90 bg-[#0D111A]/95 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              aria-label="Open navigation"
              className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
            <button
              aria-label="Select company"
              className="flex h-10 items-center gap-2 rounded-lg border border-slate-800 bg-[#161B26] px-3 text-sm text-slate-200 hover:border-slate-700"
            >
              <span className="hidden sm:inline text-slate-500">Company</span>
              <span className="font-semibold">All companies</span>
              <ChevronDown className="h-4 w-4 text-slate-500" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <button
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
                className="relative grid h-10 w-10 place-items-center rounded-lg border border-slate-800 bg-[#161B26] text-slate-400 hover:text-white"
                onClick={() => setNotificationsOpen((open) => !open)}
              >
                <Bell className="h-4.5 w-4.5" />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-[#161B26] bg-amber-400" />
              </button>
              {notificationsOpen && (
                <div className="absolute right-0 top-12 w-70 rounded-xl border border-slate-800 bg-[#161B26] p-3 shadow-2xl">
                  <p className="text-sm font-semibold">Notifications</p>
                  <p className="mt-2 text-xs leading-5 text-slate-400">
                    No live notifications. Demonstration items are shown on the dashboard.
                  </p>
                </div>
              )}
            </div>
            <div className="relative">
              <button
                aria-label="Open user profile"
                aria-expanded={profileOpen}
                className="flex h-10 items-center gap-2 rounded-lg border border-slate-800 bg-[#161B26] px-2 pr-3 text-sm"
                onClick={() => setProfileOpen((open) => !open)}
              >
                <span className="grid h-7 w-7 place-items-center rounded-md bg-teal-500/15 text-xs font-bold text-teal-300">
                  GM
                </span>
                <span className="hidden sm:inline text-slate-300">Group user</span>
                <ChevronDown className="hidden h-4 w-4 text-slate-500 sm:block" />
              </button>
              {profileOpen && (
                <div className="absolute right-0 top-12 w-70 rounded-xl border border-slate-800 bg-[#161B26] p-2 shadow-2xl">
                  <Link
                    href="/account/password"
                    onClick={() => setProfileOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white"
                  >
                    Change password
                  </Link>
                  <button
                    type="button"
                    onClick={logout}
                    className="w-full rounded-lg px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-800 hover:text-white"
                  >
                    Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  )
}

function NavigationGroup({
  items,
  pathname,
  label,
}: {
  items: typeof primaryNavigation
  pathname: string
  label?: string
}) {
  return (
    <div>
      {label && (
        <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-600">
          {label}
        </p>
      )}
      <div className="space-y-1">
        {items.map((item) => {
          const Icon = item.icon
          const active = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={`flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm transition-colors ${
                active
                  ? 'bg-teal-500/10 text-teal-300'
                  : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100'
              }`}
            >
              <Icon className="h-4.5 w-4.5 shrink-0" />
              <span className="truncate">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
