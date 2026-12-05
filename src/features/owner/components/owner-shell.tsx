import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Link, useNavigate } from '@tanstack/react-router'
import { Building2, CreditCard, LogOut, Menu, User, X } from 'lucide-react'
import { type ReactNode, useState } from 'react'
import { toast } from 'sonner'
import { BrandMark } from '#/components/layout/brand-mark'
import { Breadcrumbs } from '#/components/layout/breadcrumbs'
import { ThemeToggle } from '#/components/layout/theme-toggle'
import { Button } from '#/components/ui/button'
import { logoutOwner } from '#/features/auth/api'
import { ownerProfileQueryOptions } from '#/features/owner/queries'
import { cn } from '#/lib/cn'
import { t } from '#/lib/i18n/index'

const OWNER_NAV_ITEMS = [
  { to: '/owner/dashboard/pharmacies', labelKey: 'owner.nav.pharmacies', icon: Building2 },
  { to: '/owner/dashboard/account', labelKey: 'owner.nav.account', icon: User },
  { to: '/owner/dashboard/billing', labelKey: 'owner.nav.billing', icon: CreditCard },
] as const

interface OwnerShellProps {
  children: ReactNode
}

export function OwnerShell({ children }: OwnerShellProps) {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { data: profile } = useQuery(ownerProfileQueryOptions)

  const logoutMutation = useMutation({
    mutationFn: logoutOwner,
    onSuccess: async () => {
      queryClient.removeQueries()
      toast.success(t('auth.logoutSuccess'))
      await navigate({ to: '/login', replace: true })
    },
    onError: () => {
      toast.error(t('common.genericError'))
    },
  })

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur-xs">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-6">
            <Link to="/owner/dashboard/pharmacies" className="shrink-0">
              <BrandMark subtitle={t('brand.ownerPortal')} />
            </Link>

            <nav aria-label="Navigasi pemilik" className="hidden items-center gap-1 md:flex">
              {OWNER_NAV_ITEMS.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="inline-flex items-center gap-2 rounded-control px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    activeProps={{
                      className: 'bg-accent text-accent-foreground font-semibold',
                    }}
                  >
                    <Icon className="size-4" />
                    <span>{t(item.labelKey)}</span>
                  </Link>
                )
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            {profile ? (
              <span className="hidden rounded-badge bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground sm:inline-flex">
                {profile.username}
              </span>
            ) : null}
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              className="hidden text-muted-foreground hover:text-destructive md:inline-flex"
              disabled={logoutMutation.isPending}
              onClick={() => logoutMutation.mutate()}
            >
              <LogOut className="size-4" />
              <span>{t('common.logout')}</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label="Menu navigasi"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen ? (
          <div className="border-t border-border bg-card px-4 py-3 md:hidden">
            <nav className="flex flex-col gap-1">
              {OWNER_NAV_ITEMS.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      'flex items-center gap-2.5 rounded-control px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground',
                    )}
                    activeProps={{
                      className: 'bg-accent text-accent-foreground font-semibold',
                    }}
                  >
                    <Icon className="size-4" />
                    <span>{t(item.labelKey)}</span>
                  </Link>
                )
              })}
              <Button
                variant="ghost"
                className="mt-1 justify-start text-destructive hover:bg-destructive/10 hover:text-destructive"
                disabled={logoutMutation.isPending}
                onClick={() => logoutMutation.mutate()}
              >
                <LogOut className="size-4" />
                <span>{t('common.logout')}</span>
              </Button>
            </nav>
          </div>
        ) : null}
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8">
        <Breadcrumbs />
        {children}
      </main>
    </div>
  )
}
