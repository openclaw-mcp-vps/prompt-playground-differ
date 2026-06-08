import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Prompt Playground Differ — Compare AI Prompt Outputs Side-by-Side',
  description: 'Test prompts across OpenAI, Anthropic, and Google simultaneously. Diff outputs, track performance metrics, and ship better AI products faster.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="afde6144-ad7b-4d2e-820b-e3098aa041cf"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
