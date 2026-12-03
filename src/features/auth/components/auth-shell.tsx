import { Link } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { BrandMark } from '#/components/layout/brand-mark'
import { ThemeToggle } from '#/components/layout/theme-toggle'
import { t } from '#/lib/i18n/index'

interface AuthShellProps {
  title: string
  description: string
  subtitle?: string
  children: ReactNode
  footer?: ReactNode
}

export function AuthShell({
  title,
  description,
  subtitle = t('brand.ownerPortal'),
  children,
  footer,
}: AuthShellProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="flex items-center justify-between border-b border-border/70 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-4">
          <Link to="/" className="transition-opacity hover:opacity-80">
            <BrandMark subtitle={subtitle} />
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            <span>{t('common.back')}</span>
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-md space-y-6">
          <div className="space-y-1.5">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">{title}</h1>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>

          <div className="rounded-xl border border-border bg-card p-6 shadow-xs">{children}</div>

          {footer ? (
            <div className="text-center text-sm text-muted-foreground">{footer}</div>
          ) : null}
        </div>
      </main>
    </div>
  )
}
