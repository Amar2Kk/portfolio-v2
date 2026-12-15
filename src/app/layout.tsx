import type { Metadata } from 'next'
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google'
import { SmoothScroll } from '@/components/motion/smooth-scroll'
import { SiteHeader } from '@/components/site-header'
import { TooltipProvider } from '@/components/ui/tooltip'
import './globals.css'

const geistSans = Geist({
  variable: '--font-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

const instrumentSerif = Instrument_Serif({
  variable: '--font-serif',
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
})

// Marks the page before first paint so the hero can start hidden for its
// entrance. Skipped under reduced motion, where nothing animates.
const motionScript = `if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("motion-ok")`

export const metadata: Metadata = {
  metadataBase: new URL('https://www.ammarabbas.com'),
  title: {
    default: 'Ammar Abbas - Full-Stack Engineer (React, Next.js, Node.js)',
    template: '%s · Ammar Abbas',
  },
  description:
    'Full-stack engineer (React, Next.js, Node.js, TypeScript) building fast e-commerce storefronts, dashboards and automation. Based in Egypt, working remotely.',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <a
          href="#main"
          className="sr-only z-[60] rounded-md bg-foreground px-4 py-3 text-background focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <div aria-hidden className="starfield" />
        <SmoothScroll />
        <SiteHeader />
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  )
}
