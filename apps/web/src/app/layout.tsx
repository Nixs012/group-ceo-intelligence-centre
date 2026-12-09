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
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
