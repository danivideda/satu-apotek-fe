import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { Check, Loader2, ShieldCheck, Users } from 'lucide-react'
import { type FormEvent, useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { BrandMark } from '#/components/layout/brand-mark'
import { ThemeToggle } from '#/components/layout/theme-toggle'
import { Button } from '#/components/ui/button'
import { EmptyState, Skeleton } from '#/components/ui/empty-state'
import { FormField } from '#/components/ui/form-field'
import { Input } from '#/components/ui/input'
import { loginUser } from '#/features/auth/api'
import { pharmacyLandingQueryOptions } from '#/features/pharmacy/queries'
import { cn } from '#/lib/cn'
import { t } from '#/lib/i18n/index'

export function PharmacyLandingView() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { data: landing, isPending, isError, refetch } = useQuery(pharmacyLandingQueryOptions)

  const [selectedUserId, setSelectedUserId] = useState<number | null>(null)
  const [password, setPassword] = useState('')
  const passwordInputRef = useRef<HTMLInputElement>(null)

  const selectedUser = landing?.users.find((user) => user.id === selectedUserId) ?? null

  useEffect(() => {
    if (selectedUserId !== null) {
      setPassword('')
      passwordInputRef.current?.focus()
    }
  }, [selectedUserId])

  const loginMutation = useMutation({
    mutationFn: loginUser,
    onSuccess: async () => {
      queryClient.removeQueries()
      await navigate({ to: '/app/dashboard/home', replace: true })
    },
    onError: () => {
      toast.error(t('pharmacy.landingError'))
    },
  })

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (selectedUserId === null || !password) return
    loginMutation.mutate({ user_id: selectedUserId, password })
  }

  return (
    <div className="grid min-h-dvh lg:grid-cols-12">
      <aside className="relative hidden flex-col justify-between border-r border-border bg-secondary/60 p-10 lg:col-span-5 lg:flex">
        <BrandMark subtitle={t('brand.pharmacyApp')} />

        <div className="space-y-4">
          <p className="text-sm font-medium text-primary">{t('pharmacy.landingWelcome')}</p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            {isPending ? <Skeleton className="h-10 w-64" /> : (landing?.name ?? t('brand.name'))}
          </h1>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {t('pharmacy.landingSubtitle')}
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="size-4 text-primary" />
          <span>Perangkat terhubung ke sesi cabang aktif</span>
        </div>
      </aside>

      <main className="flex flex-col bg-background lg:col-span-7">
        <div className="flex items-center justify-between border-b border-border/70 px-6 py-4 lg:justify-end">
          <div className="lg:hidden">
            <BrandMark subtitle={landing?.name ?? t('brand.pharmacyApp')} />
          </div>
          <ThemeToggle />
        </div>

        <div className="flex flex-1 items-center justify-center px-6 py-10">
          <div className="w-full max-w-md space-y-6">
            <div className="space-y-1">
              <p className="text-sm font-medium text-primary lg:hidden">
                {landing?.name ?? t('brand.pharmacyApp')}
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                {t('pharmacy.landingSelectPrompt')}
              </h2>
              <p className="text-sm text-muted-foreground lg:hidden">
                {t('pharmacy.landingSubtitle')}
              </p>
            </div>

            {isPending ? (
              <div className="space-y-2.5">
                <Skeleton className="h-14 w-full rounded-xl" />
                <Skeleton className="h-14 w-full rounded-xl" />
              </div>
            ) : isError || !landing ? (
              <EmptyState
                icon={<Users className="size-5" />}
                title={t('common.genericError')}
                description={t('pharmacy.landingSubtitle')}
                action={
                  <Button variant="outline" onClick={() => void refetch()}>
                    {t('common.retry')}
                  </Button>
                }
              />
            ) : landing.users.length === 0 ? (
              <EmptyState
                icon={<Users className="size-5" />}
                title={t('pharmacy.landingEmptyUsersTitle')}
                description={t('pharmacy.landingEmptyUsersDesc')}
              />
            ) : (
              <div className="space-y-5">
                <fieldset
                  aria-label={t('pharmacy.landingSelectPrompt')}
                  className="space-y-2 border-0 p-0"
                >
                  {landing.users.map((user) => {
                    const isSelected = user.id === selectedUserId
                    return (
                      <button
                        key={user.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() =>
                          setSelectedUserId((prev) => (prev === user.id ? null : user.id))
                        }
                        className={cn(
                          'flex w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                          isSelected
                            ? 'border-primary bg-accent/60 text-foreground'
                            : 'border-border bg-card text-foreground hover:border-primary/40 hover:bg-muted/40',
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={cn(
                              'flex size-9 items-center justify-center rounded-full text-sm font-semibold uppercase',
                              isSelected
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-secondary text-secondary-foreground',
                            )}
                          >
                            {user.username.slice(0, 2)}
                          </div>
                          <span className="font-medium">{user.username}</span>
                        </div>
                        {isSelected ? <Check className="size-4 text-primary" /> : null}
                      </button>
                    )
                  })}
                </fieldset>

                {selectedUser ? (
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-4 rounded-xl border border-border bg-card p-5 shadow-xs animate-fade-in"
                  >
                    <FormField
                      htmlFor="staff-login-password"
                      label={t('pharmacy.landingPasswordLabel', {
                        username: selectedUser.username,
                      })}
                      required
                    >
                      <Input
                        ref={passwordInputRef}
                        id="staff-login-password"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        placeholder={t('pharmacy.landingPasswordPlaceholder')}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </FormField>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full"
                      disabled={loginMutation.isPending || password.length === 0}
                    >
                      {loginMutation.isPending ? <Loader2 className="size-4 animate-spin" /> : null}
                      <span>{t('pharmacy.landingSubmit')}</span>
                    </Button>
                  </form>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
