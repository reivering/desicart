import Image from 'next/image'
import Link from 'next/link'
import type { Media } from '@/payload-types'
import { PHOTOS, type PhotoName } from '@/lib/photos'

export const Arrow = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 18 10" width="18" height="10" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden className={`shrink-0 ${className}`}>
    <path d="M0 5h16.5M12.5 1l4 4-4 4" />
  </svg>
)

export const ChatIcon = ({ whatsapp, size = 22 }: { whatsapp: boolean; size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="shrink-0">
    {whatsapp ? (
      <>
        <path d="M3.2 20.8l1.2-4.3a8.9 8.9 0 1 1 3.3 3.2z" />
        <path d="M8.7 7.8c-.9.9-.8 2.5.9 4.6s3.6 3.2 5 2.9c1-.2 1.5-.9 1.4-1.7l-2-1-1 1.1c-1.3-.5-2.2-1.4-2.7-2.6l1-1-.9-2.2c-.6-.3-1.2-.5-1.7-.1z" />
      </>
    ) : (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="4.8" />
        <circle cx="12" cy="12" r="4" />
        <path d="M16.9 7.1h.01" strokeWidth="2.2" />
      </>
    )}
  </svg>
)

type PhotoProps = { name: PhotoName; upload?: number | Media | null; sizes: string; className?: string; priority?: boolean }

/** Fills its positioned parent. An uploaded photo replaces the stock one of the given name. */
export function Photo({ name, upload, sizes, className = '', priority }: PhotoProps) {
  const own = upload && typeof upload === 'object' && upload.url ? upload : null
  const [alt, position] = PHOTOS[name]
  return (
    <Image
      src={own ? own.url!.replace(/^https?:\/\/[^/]+/, '') : `/photos/${name}.jpg`}
      alt={own ? own.alt : alt}
      fill
      sizes={sizes}
      preload={priority}
      className={`object-cover ${className}`}
      style={{ objectPosition: own ? `${own.focalX ?? 50}% ${own.focalY ?? 50}%` : position }}
    />
  )
}

export function PhotoLink({ href, title, text, photo, upload, sizes, ratio }: {
  href: string; title: string; text: string; photo: PhotoName; upload?: number | Media | null; sizes: string; ratio: string
}) {
  return (
    <Link href={href} className="group block">
      <span className={`relative block overflow-hidden bg-wash ${ratio}`}>
        <Photo name={photo} upload={upload} sizes={sizes} className="transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]" />
      </span>
      <span className="block pt-3 pr-2 pb-8">
        <span className="flex items-baseline gap-2.5 font-serif text-[1.125rem] leading-snug sm:text-[1.375rem]">
          {title}
          <Arrow className="hidden transition-transform duration-300 ease-out group-hover:translate-x-1.5 sm:block" />
        </span>
        <span className="mt-1 block text-sm text-mute sm:text-[0.9375rem]">{text}</span>
      </span>
    </Link>
  )
}

export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
)
