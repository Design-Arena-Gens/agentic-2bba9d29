import './globals.css'

export const metadata = {
  title: 'The Pillars of Success - A Guide to Discipline, Focus & Achievement',
  description: 'Master the fundamental pillars of success through discipline, focus, and proven rules for achievement',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
