import { render, screen, within } from '@testing-library/react'
import '@testing-library/jest-dom'
import Dashboard from './page'
import AppShell from '../components/app-shell'

jest.mock('next/navigation', () => ({
  usePathname: () => '/',
}))

describe('dashboard page', () => {
  beforeEach(() => {
    render(
      <AppShell>
        <Dashboard />
      </AppShell>,
    )
  })

  it('renders the dashboard heading', () => {
    expect(
      screen.getByRole('heading', { name: 'Executive Dashboard' }),
    ).toBeInTheDocument()
  })

  it('displays the demonstration-data warning', () => {
    expect(screen.getByRole('note')).toHaveTextContent(
      'Demonstration data only. Figures shown are not live company data.',
    )
  })

  it('renders the main navigation', () => {
    const navigation = screen.getByRole('navigation')

    expect(
      within(navigation).getByRole('link', { name: 'Executive Command Centre' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Notifications' }),
    ).toBeInTheDocument()
  })
})
