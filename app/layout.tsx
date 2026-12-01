import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'

import Header from '@/shared/components/header'
import ThemeWrapper from './theme-wrapper'
import './globals.css'

const poppins = Poppins({
    variable: '--font-poppins',
    subsets: ['latin'],
    weight: ['400', '500', '700'],
})

export const metadata: Metadata = {
    title: 'Arjay Marquez',
    description:
        'Mid Frontend Developer with five years of React. I build the spec-driven AI workflow my team ships with: Claude Code skills and agents, plus the tests and review gates that keep their output honest.',
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en">
            <body className={`${poppins.className} antialiased`}>
                <ThemeWrapper>
                    <Header />
                    <main className="w-full mx-auto px-[20]">{children}</main>
                </ThemeWrapper>
            </body>
        </html>
    )
}
