import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' })
export const metadata: Metadata = { title: 'Ayushman Health & Fitness | Demo', description: 'An integrated wellness experience for fitness and healthcare. Demonstration with fictional sample data.' }
export const viewport: Viewport = { themeColor: '#102c36' }
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en" className="bg-background"><body className={`${jakarta.variable} font-sans antialiased`}>{children}</body></html> }
