'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import type { Chat, ServiceCard } from '@/lib/data'
import { ChatIcon } from './bits'

const LINKS = [
  ['How It Works', '/#how-it-works'],
  ['Reviews', '/reviews'],
  ['About', '/about'],
  ['Contact', '#contact'],
]

export const Wordmark = () => (
  <span className="flex flex-col items-center font-serif leading-none">
    <span className="text-[0.625rem] tracking-[0.42em] [margin-right:-0.42em]">THE</span>
    <span className="mt-1 text-[1.375rem] tracking-[0.2em] [margin-right:-0.2em] lg:text-[1.75rem]">DESICART</span>
  </span>
)

export function Header({ cards, chat }: { cards: Pick<ServiceCard, 'title' | 'href'>[]; chat: Chat }) {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLDivElement>(null)
  const drawer = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !menu.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [open])

  const here = (href: string) => (path === href ? 'page' : undefined)
  const link = 'inline-flex min-h-11 items-center underline-offset-[6px] hover:underline aria-[current=page]:underline'
  const closeDrawer = () => drawer.current?.close()

  return (
    // On desktop the wordmark row scrolls away and the navigation row stays.
    <header className="sticky top-0 z-40 border-b border-line bg-paper lg:-top-[5.5rem]">
      <div className="wrap grid h-16 grid-cols-[1fr_auto_1fr] items-center lg:h-[5.5rem]">
        <button type="button" className="-ml-2.5 flex size-11 items-center justify-center lg:hidden" aria-label="Open menu" onClick={() => drawer.current?.showModal()}>
          <svg width="22" height="14" stroke="currentColor" strokeWidth="1.4" aria-hidden><path d="M0 1h22M0 7h22M0 13h22" /></svg>
        </button>
        <Link href="/" aria-label="The DesiCart, home" className="col-start-2"><Wordmark /></Link>
        <Link href="/request" className="justify-self-end py-3 text-sm font-medium underline underline-offset-4 lg:hidden">Request</Link>
      </div>

      <nav aria-label="Main" className="wrap relative hidden h-14 items-center justify-center gap-8 text-[0.9375rem] lg:flex">
        <div ref={menu} className="relative">
          <button type="button" aria-expanded={open} aria-controls="services-menu" onClick={() => setOpen(!open)} className={`${link} gap-2`}>
            Services
            <svg width="10" height="6" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden className={`transition-transform ${open ? 'rotate-180' : ''}`}><path d="m1 1 4 4 4-4" /></svg>
          </button>
          {open && (
            <ul id="services-menu" className="fade absolute top-full left-0 -ml-6 w-72 border border-line bg-paper py-3" onClick={() => setOpen(false)}>
              {[...cards, { title: 'See all services', href: '/services' }].map((c) => (
                <li key={c.title}><Link href={c.href} className="block px-6 py-2 hover:bg-wash last:font-medium">{c.title}</Link></li>
              ))}
            </ul>
          )}
        </div>
        {LINKS.map(([label, href]) => <Link key={label} href={href} aria-current={here(href)} className={link}>{label}</Link>)}
        <Link href="/request" className="btn btn-solid absolute right-10 min-h-10 px-5 py-2 text-sm">Request a Service</Link>
      </nav>

      <dialog ref={drawer} aria-label="Menu" className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-paper lg:hidden" onClick={(e) => (e.target as Element).closest('a') && closeDrawer()}>
        <div className="wrap flex h-16 items-center justify-between border-b border-line">
          <button type="button" className="-ml-2.5 flex size-11 items-center justify-center" aria-label="Close menu" onClick={closeDrawer}>
            <svg width="18" height="18" stroke="currentColor" strokeWidth="1.4" aria-hidden><path d="m1 1 16 16M17 1 1 17" /></svg>
          </button>
          <Link href="/request" className="btn btn-solid min-h-10 px-5 py-2 text-sm">Request a Service</Link>
        </div>
        <nav aria-label="Mobile" className="wrap pt-5 pb-10">
          <ul>
            {cards.map((c) => <li key={c.title}><Link href={c.href} className="block py-2 font-serif text-[1.625rem] leading-tight">{c.title}</Link></li>)}
          </ul>
          <ul className="mt-5 grid grid-cols-2 border-t border-line pt-4">
            {[['All services', '/services'], ...LINKS, ['Shipping cost', '#shipping']].map(([label, href]) => (
              <li key={label}><Link href={href} className="block py-2.5">{label}</Link></li>
            ))}
          </ul>
          <a href={chat.url} target="_blank" rel="noreferrer" className="btn btn-line mt-6 w-full"><ChatIcon whatsapp={chat.whatsapp} />{chat.label}</a>
        </nav>
      </dialog>
    </header>
  )
}
