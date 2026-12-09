'use client'

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div role="alert" className="rounded-xl border border-red-500/20 bg-red-500/[0.07] px-6 py-8">
      <p className="text-sm font-semibold text-red-200">This view could not be loaded</p>
      <p className="mt-2 text-sm text-slate-400">
        Refresh the view to retry. No live business records are affected.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-5 rounded-lg border border-red-400/30 px-4 py-2 text-sm text-red-100 hover:bg-red-400/10"
      >
        Retry
      </button>
    </div>
  )
}
