import { notFound } from 'next/navigation'
import { EmptyState } from '../../components/ui-state'

const moduleNames: Record<string, { title: string; description: string }> = {
  'company-portfolio': {
    title: 'Company Portfolio',
    description: 'Company-level profiles and group structure.',
  },
  'financial-intelligence': {
    title: 'Financial Intelligence',
    description: 'Group financial trends, controls and executive comparisons.',
  },
  'revenue-intelligence': {
    title: 'Revenue Intelligence',
    description: 'Revenue performance and portfolio-level trends.',
  },
  'sales-management': {
    title: 'Sales Management',
    description: 'Sales pipeline and management views.',
  },
  'customer-management': {
    title: 'Customer Management',
    description: 'Customer portfolio and relationship summaries.',
  },
  'workforce-management': {
    title: 'Workforce Management',
    description: 'Workforce and organizational reporting views.',
  },
  'operations-management': {
    title: 'Operations Management',
    description: 'Operational targets and management information.',
  },
  'strategic-planning': {
    title: 'Strategic Planning',
    description: 'Objectives, initiatives and strategic milestones.',
  },
  'risk-management': {
    title: 'Risk Management',
    description: 'Enterprise risks and mitigation tracking.',
  },
  'reports-analytics': {
    title: 'Reports and Analytics',
    description: 'Executive reports and analytical views.',
  },
  'data-integrations': {
    title: 'Data Integrations',
    description: 'Controlled imports and integration status.',
  },
  notifications: {
    title: 'Notifications',
    description: 'System and business workflow notifications.',
  },
  'system-administration': {
    title: 'System Administration',
    description: 'System settings and administrative configuration.',
  },
}

export function generateStaticParams() {
  return Object.keys(moduleNames).map((module) => ({ module }))
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ module: string }>
}) {
  const { module } = await params
  const content = moduleNames[module]

  if (!content) notFound()

  return (
    <div>
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-400">GCIC foundation module</p>
        <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">{content.title}</h1>
        <p className="mt-2 text-sm text-slate-400">{content.description}</p>
      </header>

      <p role="note" className="mt-5 rounded-xl border border-amber-500/20 bg-amber-500/[0.07] px-4 py-3 text-sm text-amber-200">
        Synthetic workspace only. This foundation page does not contain live business data or workflow logic.
      </p>

      <div className="mt-6">
        <EmptyState
          title="No records to display"
          description="This module will be populated after the corresponding roadmap milestone is implemented."
        />
      </div>
    </div>
  )
}
