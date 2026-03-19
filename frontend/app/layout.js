import './globals.css'

export const metadata = {
  title: 'Lead Manager',
  description: 'Simple lead management system',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
