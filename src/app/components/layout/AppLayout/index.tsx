import Navbar from "../../Navbar"

interface AppLayoutProps {
  title: string
  sidebar: React.ReactNode
  children: React.ReactNode
}

export default function AppLayout({
  title,
  sidebar,
  children,
}: AppLayoutProps) {
  return (
    <div className="h-screen flex flex-col">
      {/* Navbar */}
      <header className="h-14 border-b px-4 flex items-center">
        <Navbar title={title} />
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 border-r p-4">
          {sidebar}
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
