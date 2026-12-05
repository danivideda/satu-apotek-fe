import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Link, useNavigate } from '@tanstack/react-router'
import { Home, LogOut, Menu, Package, ShoppingCart, X } from 'lucide-react'
import { type ReactNode, useState } from 'react'
import { toast } from 'sonner'
import { BrandMark } from '#/components/layout/brand-mark'
import { Breadcrumbs } from '#/components/layout/breadcrumbs'
import { ThemeToggle } from '#/components/layout/theme-toggle'
import { Button } from '#/components/ui/button'
import { logoutUser } from '#/features/auth/api'
import { pharmacyLandingQueryOptions, userProfileQueryOptions } from '#/features/pharmacy/queries'
import { t } from '#/lib/i18n/index'

const APP_NAV_ITEMS = [
  { to: '/app/dashboard/home', labelKey: 'pharmacy.nav.home', icon: Home },
  { to: '/app/dashboard/master-produk', labelKey: 'pharmacy.nav.products', icon: Package },
  { to: '/app/dashboard/penjualan', labelKey: 'pharmacy.nav.sales', icon: ShoppingCart },
] as const

interface PharmacyShellProps {
  children: ReactNode
}

export function PharmacyShell({ children }: PharmacyShellProps) {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [drawerOpen, setDrawerOpen] = useState(false)

  const { data: pharmacy } = useQuery(pharmacyLandingQueryOptions)
  const { data: userProfile } = useQuery(userProfileQueryOptions)

  const logoutMutation = useMutation({
    mutationFn: logoutUser,
    onSuccess: async () => {
      queryClient.removeQueries()
      toast.success(t('auth.logoutSuccess'))
      await navigate({ to: '/app/landing', replace: true })
    },
    onError: () => {
      toast.error(t('common.genericError'))
    },
  })

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex h-16 items-center border-b border-sidebar-border px-4">
          <BrandMark subtitle={pharmacy?.name ?? t('brand.pharmacyApp')} />
        </div>

        <nav aria-label="Navigasi apotek" className="flex flex-col gap-1 p-3">
          {APP_NAV_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setDrawerOpen(false)}
                className="flex items-center gap-2.5 rounded-control px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                activeProps={{
                  className: 'bg-sidebar-accent text-sidebar-accent-foreground font-semibold',
                }}
              >
                <Icon className="size-4 shrink-0" />
                <span>{t(item.labelKey)}</span>
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="border-t border-sidebar-border p-3">
        <div className="mb-2 flex items-center justify-between px-2">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">
              {userProfile?.username ?? 'Staf'}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {pharmacy?.name ?? t('brand.pharmacyApp')}
            </p>
          </div>
          <ThemeToggle />
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
          disabled={logoutMutation.isPending}
          onClick={() => logoutMutation.mutate()}
        >
          <LogOut className="size-4" />
          <span>{t('common.logout')}</span>
        </Button>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-dvh bg-background">
      <aside className="hidden w-64 shrink-0 border-r border-sidebar-border bg-sidebar text-sidebar-foreground lg:block">
        <div className="sticky top-0 h-dvh">{sidebarContent}</div>
      </aside>

      {drawerOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-foreground/40 backdrop-blur-[2px]"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[80vw] border-r border-sidebar-border bg-sidebar text-sidebar-foreground shadow-xl">
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-3"
              aria-label={t('common.close')}
              onClick={() => setDrawerOpen(false)}
            >
              <X className="size-4" />
            </Button>
            {sidebarContent}
          </aside>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-border bg-card/95 px-4 backdrop-blur-xs sm:px-6">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label="Buka menu"
              onClick={() => setDrawerOpen(true)}
            >
              <Menu className="size-5" />
            </Button>
            <Breadcrumbs />
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
          {children}
        </main>
      </div>
    </div>
  )
}
