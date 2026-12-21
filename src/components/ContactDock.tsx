'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import type { Chat, ServiceCard } from '@/lib/data'
import { ChatIcon } from './bits'

/** Appears once the first screen, which has its own buttons, is out of view. */
export function ContactDock({ chat, pages }: { chat: Chat; pages: Pick<ServiceCard, 'title' | 'href' | 'form'>[] }) {
  const path = usePathname()
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const update = () => setShown(scrollY > innerHeight * 0.7)
    update()
    addEventListener('scroll', update, { passive: true })
    return () => removeEventListener('scroll', update)
  }, [path])
  if (path === '/request' || !shown) return null

  const page = pages.find((p) => p.href.split('#')[0] === path)
  const text = page ? `Hello, I have a question about ${page.title}.` : 'Hello, I have a question about The DesiCart.'
  const url = chat.whatsapp ? `${chat.url}?text=${encodeURIComponent(text)}` : chat.url
  return (
    <div className="fade fixed inset-x-0 bottom-0 z-30 flex border-t border-line bg-paper pb-[env(safe-area-inset-bottom)] lg:inset-x-auto lg:right-8 lg:bottom-8 lg:border lg:border-ink">
      <Link href={page ? `/request?service=${page.form}` : '/request'} className="flex h-14 flex-1 items-center justify-center bg-ink font-medium text-paper lg:hidden">Request a Service</Link>
      <a href={url} target="_blank" rel="noreferrer" aria-label={chat.label} className="flex h-14 w-16 items-center justify-center transition-colors lg:w-14 lg:hover:bg-ink lg:hover:text-paper">
        <ChatIcon whatsapp={chat.whatsapp} size={24} />
      </a>
    </div>
  )
}
