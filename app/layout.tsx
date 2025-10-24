// app/layout.tsx
export const metadata = { title: 'Level Devil Mini', description: 'troll platformer' }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang='en'><body style={{ margin: 0, background: '#101014' }}>{children}</body></html>
}
