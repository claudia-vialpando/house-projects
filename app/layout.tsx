import './globals.css'
export const metadata = { title: 'House Projects', description: '410 North 15th St Project Tracker' }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="text-white antialiased">{children}</body>
    </html>
  )
}
