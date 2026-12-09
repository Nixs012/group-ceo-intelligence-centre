import ApiConnectivity from './api-connectivity'

const kpis = [
  { label: 'Group revenue', value: 'KES 12.4M', change: '+12.5%', tone: 'teal' },
  { label: 'Group operating profit', value: 'KES 3.2M', change: '25.8% margin', tone: 'green' },
  { label: 'Net cash flow', value: 'KES 5.6M', change: '+8.3%', tone: 'blue' },
]

const companies = [
  ['Company 01', 'Revenue', 'KES 2.4M', '+12.5%'],
  ['Company 02', 'Revenue', 'KES 1.8M', '+7.2%'],
  ['Company 03', 'Revenue', 'KES 1.5M', '+9.8%'],
  ['Company 04', 'Revenue', 'KES 1.4M', '+4.1%'],
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <header>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-400">Executive command centre</p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">Executive Dashboard</h1>
            <p className="mt-2 text-sm text-slate-400">Consolidated group overview</p>
          </div>
          <p className="text-xs text-slate-500">Reporting period: Synthetic Q4</p>
        </div>
        <p role="note" className="mt-5 rounded-xl border border-amber-500/20 bg-amber-500/[0.07] px-4 py-3 text-sm text-amber-200">
          Demonstration data only. Figures shown are not live company data.
        </p>
        <ApiConnectivity />
      </header>

      <section aria-label="Key performance indicators" className="grid gap-4 md:grid-cols-3">
        {kpis.map((kpi) => (
          <article key={kpi.label} className="rounded-xl border border-slate-800 bg-[#161B26] p-5 shadow-[0_12px_32px_rgba(0,0,0,0.12)]">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">{kpi.label}</p>
            <p className="mt-3 text-2xl font-bold text-white">{kpi.value}</p>
            <p className="mt-3 text-xs font-semibold text-teal-300">{kpi.change}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(280px,.8fr)]">
        <article className="rounded-xl border border-slate-800 bg-[#161B26] p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-white">Portfolio performance</p>
              <p className="mt-1 text-xs text-slate-500">Synthetic monthly revenue trend</p>
            </div>
            <span className="rounded-md border border-slate-800 px-2.5 py-1 text-xs text-slate-400">12 months</span>
          </div>
          <div className="mt-7 flex h-52 items-end gap-2 sm:gap-3" aria-label="Synthetic revenue chart">
            {[46, 52, 49, 58, 62, 56, 68, 72, 65, 78, 82, 88].map((height, index) => (
              <div key={index} className="flex h-full flex-1 items-end">
                <div
                  className="w-full rounded-t-sm bg-linear-to-t from-teal-700/80 to-teal-400/90 transition-[height] duration-500"
                  style={{ height: `${height}%` }}
                  title={`Synthetic month ${index + 1}: ${height}%`}
                />
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-xl border border-slate-800 bg-[#161B26] p-5 sm:p-6">
          <p className="text-sm font-semibold text-white">Company overview</p>
          <div className="mt-4 divide-y divide-slate-800/80">
            {companies.map(([company, metric, value, change]) => (
              <div key={company} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm text-slate-200">{company}</p>
                  <p className="mt-1 text-xs text-slate-500">{metric}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-white">{value}</p>
                  <p className="mt-1 text-xs text-teal-300">{change}</p>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-xl border border-slate-800 bg-[#161B26] p-5 sm:p-6">
          <p className="text-sm font-semibold text-white">Recent activity</p>
          <div className="mt-4 space-y-3">
            {[
              ['Company 03', 'Added a new strategic initiative', '2h ago'],
              ['Company 05', 'Updated demonstration financials', '4h ago'],
              ['Group report', 'Published a synthetic market report', '6h ago'],
            ].map(([title, detail, time]) => (
              <div key={title} className="flex gap-3 rounded-lg border border-slate-800/70 px-3 py-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-teal-400" />
                <div className="min-w-0">
                  <p className="text-sm text-slate-200">{title}</p>
                  <p className="mt-1 text-xs text-slate-500">{detail}</p>
                </div>
                <span className="ml-auto shrink-0 text-xs text-slate-600">{time}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-xl border border-slate-800 bg-[#161B26] p-5 sm:p-6">
          <p className="text-sm font-semibold text-white">Notifications</p>
          <div className="mt-4 space-y-3">
            {[
              ['Financial report', 'New demonstration report available', 'Just now'],
              ['System status', 'Foundation services operating normally', '2h ago'],
              ['Backup status', 'Scheduled backup completed', 'Yesterday'],
            ].map(([title, detail, time]) => (
              <div key={title} className="flex items-start justify-between gap-4 rounded-lg bg-slate-900/50 px-3 py-3">
                <div>
                  <p className="text-sm text-slate-300">{title}</p>
                  <p className="mt-1 text-xs text-slate-500">{detail}</p>
                </div>
                <span className="shrink-0 text-xs text-slate-600">{time}</span>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  )
}
