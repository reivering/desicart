import { mkdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { collections, globals } from './collections.ts'
import { seed } from './content/seed.ts'
import { migrations } from './migrations/index.ts'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const production = process.env.NODE_ENV === 'production'
const env = process.env

if (!env.PAYLOAD_SECRET) throw new Error('PAYLOAD_SECRET is missing. Copy .env.example to .env and fill it in.')
mkdirSync('data', { recursive: true })

export default buildConfig({
  secret: env.PAYLOAD_SECRET,
  serverURL: env.SITE_URL,
  admin: {
    user: 'users',
    importMap: { baseDir: dirname },
    meta: { titleSuffix: ' | The DesiCart' },
  },
  collections,
  globals,
  graphQL: { disable: true },
  // Development and production use separate files because development changes the tables without migrations.
  db: sqliteAdapter({
    client: { url: env.DATABASE_URL || (production ? 'file:./data/desicart.db' : 'file:./data/dev.db') },
    migrationDir: path.resolve(dirname, 'migrations'),
    prodMigrations: migrations,
  }),
  email: env.SMTP_HOST
    ? nodemailerAdapter({
        defaultFromAddress: env.EMAIL_FROM!,
        defaultFromName: 'The DesiCart',
        skipVerify: true,
        transportOptions: {
          host: env.SMTP_HOST,
          port: Number(env.SMTP_PORT || 465),
          secure: Number(env.SMTP_PORT || 465) === 465,
          auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
        },
      })
    : undefined,
  upload: { limits: { fileSize: 20 * 1024 * 1024 } },
  sharp,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  onInit: seed,
})
