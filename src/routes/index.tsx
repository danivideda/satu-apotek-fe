import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Building2, MonitorSmartphone } from 'lucide-react'
import { BrandMark } from '#/components/layout/brand-mark'
import { ThemeToggle } from '#/components/layout/theme-toggle'
import { Button } from '#/components/ui/button'
import { t } from '#/lib/i18n/index'

export const Route = createFileRoute('/')({
  component: LandingPage,
})

function LandingPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="border-b border-border/70">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <BrandMark />
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/login">{t('landing.ownerLoginAction')}</Link>
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-12 px-4 py-12 sm:px-6 sm:py-16">
        <section className="max-w-2xl space-y-4">
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
            {t('landing.headline')}
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t('landing.subtitle')}
          </p>
        </section>

        <section className="grid gap-5 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 shadow-xs">
            <div className="space-y-3">
              <div className="flex size-11 items-center justify-center rounded-lg bg-secondary text-primary">
                <Building2 className="size-5" />
              </div>
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                {t('landing.ownerCardTitle')}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {t('landing.ownerCardDesc')}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button asChild>
                <Link to="/login">
                  <span>{t('landing.ownerLoginAction')}</span>
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/register">{t('landing.ownerRegisterAction')}</Link>
              </Button>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 shadow-xs">
            <div className="space-y-3">
              <div className="flex size-11 items-center justify-center rounded-lg bg-secondary text-primary">
                <MonitorSmartphone className="size-5" />
              </div>
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                {t('landing.appCardTitle')}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {t('landing.appCardDesc')}
              </p>
            </div>

            <div className="mt-6">
              <Button variant="secondary" asChild>
                <Link to="/app/connect">
                  <span>{t('landing.appConnectAction')}</span>
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
