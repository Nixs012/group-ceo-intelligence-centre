import './globals.css'
import AppShell from '../components/app-shell'

export const metadata = {
  title: 'Group CEO Intelligence Centre',
  description: 'Multi-company business management and intelligence platform',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}
