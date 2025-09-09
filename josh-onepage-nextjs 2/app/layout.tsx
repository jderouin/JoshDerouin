export const metadata = {
  title: "Josh Derouin — Resourceful",
  description: "Ideas, playbooks, and experiments on brand, performance, and analytics."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
