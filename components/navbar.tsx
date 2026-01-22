'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { FaRoad, FaBookmark, FaClipboardList } from 'react-icons/fa'

export default function Navbar() {
  const pathname = usePathname()

  const links = [
    { href: '/', label: 'Belgilar', name: 'signs', icon: FaRoad },
    { href: '/rules', label: 'Qoidalar', name: 'rules', icon: FaBookmark },
    { href: '/test', label: 'Test', name: 'test', icon: FaClipboardList },
  ]

  const isActive = (href: string) => {
    if (href === '/' && pathname === '/') return true
    if (href !== '/' && pathname.startsWith(href)) return true
    return false
  }

  return (
    <nav className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-lg border-b border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
        <Link
  href="/"
  className="flex items-center gap-3 font-bold text-2xl hover:opacity-80 transition-opacity"
>
  <img
    src="/images/c3611853-1690-4169-920e-ed20a8b52556-Photoroom.png"
    alt="Mashrapov Yo'l Qoidalari"
    className="w-16 h-27 object-contain"
  />
</Link>
          <div className="flex gap-2">
            {links.map((link) => {
              const Icon = link.icon
              const active = isActive(link.href)
              return (
                <Button
                  key={link.name}
                  asChild
                  className={`flex items-center gap-2 transition-all ${
                    active
                      ? 'bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-md'
                      : 'text-primary-foreground hover:bg-primary-foreground/20 border border-primary-foreground/20'
                  }`}
                  variant="ghost"
                >
                  <Link href={link.href}>
                    <Icon className="text-lg" />
                    <span className="hidden sm:inline">{link.label}</span>
                  </Link>
                </Button>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}
