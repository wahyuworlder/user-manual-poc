'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

type Item = {
  title: string
  href: string
}

export default function Sidebar({ items }: { items: Item[] }) {
  const pathname = usePathname()

  return (
    <aside className="w-64">
      <ul className="space-y-1 p-4">
        {items.map((item) => {
          const isActive = pathname === item.href

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`block rounded px-3 py-2 text-sm ${
                  isActive
                    ? 'bg-blue-100 font-semibold text-blue-700'
                    : 'hover:bg-gray-100'
                }`}
              >
                {item.title}
              </Link>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}
