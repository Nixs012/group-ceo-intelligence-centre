export function PageLoading({ label = 'Loading content' }: { label?: string }) {
  return (
    <div role="status" aria-label={label} className="animate-pulse space-y-5">
      <div className="h-8 w-64 rounded-lg bg-slate-800" />
      <div className="grid gap-4 md:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="h-32 rounded-xl border border-slate-800 bg-slate-900/60" />
        ))}
      </div>
      <div className="h-64 rounded-xl border border-slate-800 bg-slate-900/60" />
    </div>
  )
}

export function EmptyState({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="rounded-xl border border-dashed border-slate-700 bg-slate-900/30 px-6 py-12 text-center">
      <p className="text-sm font-semibold text-slate-200">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">{description}</p>
    </div>
  )
}
