import { useForm } from '@tanstack/react-form'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Check, Clock, Copy, KeyRound, Loader2, RefreshCw, UserPlus, Users } from 'lucide-react'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { PageHeader } from '#/components/layout/page-header'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '#/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '#/components/ui/dialog'
import { EmptyState, Skeleton } from '#/components/ui/empty-state'
import { FormField } from '#/components/ui/form-field'
import { Input } from '#/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '#/components/ui/table'
import { createStaffUser, generatePharmacyCode } from '#/features/owner/api'
import {
  ownerPharmacyCodeQueryOptions,
  ownerPharmacyDetailQueryOptions,
  ownerQueryKeys,
} from '#/features/owner/queries'
import { CreateStaffUserSchema } from '#/features/owner/schemas'
import { ApiError } from '#/lib/api-client'
import { formatCountdown, formatDateId } from '#/lib/format'
import { t } from '#/lib/i18n/index'

interface PharmacyDetailViewProps {
  appId: string
}

export function PharmacyDetailView({ appId }: PharmacyDetailViewProps) {
  const {
    data: pharmacy,
    isPending,
    isError,
    refetch,
  } = useQuery(ownerPharmacyDetailQueryOptions(appId))

  if (isPending) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-16 w-2/3" />
        <div className="grid gap-6 lg:grid-cols-5">
          <Skeleton className="h-72 lg:col-span-3" />
          <Skeleton className="h-72 lg:col-span-2" />
        </div>
      </div>
    )
  }

  if (isError || !pharmacy) {
    return (
      <EmptyState
        icon={<KeyRound className="size-5" />}
        title={t('common.genericError')}
        description={t('owner.pharmaciesDesc')}
        action={
          <Button variant="outline" onClick={() => void refetch()}>
            {t('common.retry')}
          </Button>
        }
      />
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={pharmacy.name}
        description={pharmacy.address || t('owner.detail.addressEmpty')}
        actions={<AddStaffUserDialog appId={appId} pharmacyName={pharmacy.name} />}
      />

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle>{t('owner.detail.infoTitle')}</CardTitle>
            </CardHeader>
            <CardContent className="divide-y divide-border">
              <DetailRow label={t('owner.detail.nameLabel')} value={pharmacy.name} />
              <DetailRow
                label={t('owner.detail.addressLabel')}
                value={pharmacy.address || t('owner.detail.addressEmpty')}
              />
              <DetailRow
                label={t('owner.detail.appIdLabel')}
                value={
                  <code className="rounded bg-muted px-2 py-0.5 font-mono text-xs text-foreground tabular-nums">
                    {pharmacy.app_id}
                  </code>
                }
              />
              <DetailRow
                label={t('owner.detail.createdAtLabel')}
                value={formatDateId(pharmacy.created_at)}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0">
              <div className="space-y-1">
                <CardTitle>{t('owner.detail.usersTitle')}</CardTitle>
                <CardDescription>{t('owner.detail.usersDesc')}</CardDescription>
              </div>
              <Badge variant="secondary" className="tabular-nums">
                {t('common.totalItems', { count: pharmacy.users.length })}
              </Badge>
            </CardHeader>
            <CardContent>
              {pharmacy.users.length === 0 ? (
                <EmptyState
                  icon={<Users className="size-5" />}
                  title={t('owner.detail.usersEmptyTitle')}
                  description={t('owner.detail.usersEmptyDesc')}
                  action={<AddStaffUserDialog appId={appId} pharmacyName={pharmacy.name} />}
                />
              ) : (
                <div className="overflow-hidden rounded-surface border border-border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>{t('owner.detail.tableUsername')}</TableHead>
                        <TableHead>{t('owner.detail.tableCredential')}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {pharmacy.users.map((user) => (
                        <TableRow key={user.id ?? user.username}>
                          <TableCell className="font-medium text-foreground">
                            {user.username}
                          </TableCell>
                          <TableCell className="font-mono text-xs text-muted-foreground">
                            ••••••••
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <ActivationCodeCard appId={appId} />
        </div>
      </div>
    </div>
  )
}

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-medium text-foreground">{value}</span>
    </div>
  )
}

function useCountdownMs(expiresAt: string | undefined): number {
  const [remainingMs, setRemainingMs] = useState<number>(() => {
    if (!expiresAt) return 0
    return Math.max(0, new Date(expiresAt).getTime() - Date.now())
  })

  useEffect(() => {
    if (!expiresAt) {
      setRemainingMs(0)
      return
    }
    const targetTime = new Date(expiresAt).getTime()
    const update = () => setRemainingMs(Math.max(0, targetTime - Date.now()))
    update()
    const interval = window.setInterval(update, 1000)
    return () => window.clearInterval(interval)
  }, [expiresAt])

  return remainingMs
}

function ActivationCodeCard({ appId }: { appId: string }) {
  const queryClient = useQueryClient()
  const [copied, setCopied] = useState(false)

  const { data: codeData, isPending } = useQuery(ownerPharmacyCodeQueryOptions(appId))
  const remainingMs = useCountdownMs(codeData?.expires_at)
  const isExpired = Boolean(codeData) && remainingMs <= 0

  const generateMutation = useMutation({
    mutationFn: () => generatePharmacyCode(appId),
    onSuccess: (nextCode) => {
      queryClient.setQueryData(ownerQueryKeys.pharmacyCode(appId), nextCode)
      toast.success(t('owner.detail.codeGenerated'))
    },
    onError: () => {
      toast.error(t('common.genericError'))
    },
  })

  async function handleCopy(code: string) {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      toast.success(t('common.copied'))
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      toast.error(t('common.genericError'))
    }
  }

  return (
    <Card className="sticky top-22">
      <CardHeader>
        <div className="flex items-center gap-2 text-primary">
          <KeyRound className="size-4" />
          <CardTitle>{t('owner.detail.codeTitle')}</CardTitle>
        </div>
        <CardDescription>{t('owner.detail.codeDesc')}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {isPending ? (
          <Skeleton className="h-24 w-full" />
        ) : codeData ? (
          <div className="rounded-surface border border-border bg-muted/40 p-5 text-center">
            <div className="flex items-center justify-center gap-3">
              <code className="font-mono text-3xl font-semibold tracking-[0.22em] text-foreground uppercase tabular-nums">
                {codeData.code}
              </code>
              <Button
                variant="outline"
                size="icon"
                onClick={() => void handleCopy(codeData.code)}
                aria-label={t('common.copy')}
              >
                {copied ? <Check className="size-4 text-success" /> : <Copy className="size-4" />}
              </Button>
            </div>

            <div className="mt-3 flex items-center justify-center gap-1.5 text-xs">
              <Clock className="size-3.5 text-muted-foreground" />
              {isExpired ? (
                <span className="font-medium text-destructive">
                  {t('owner.detail.codeExpired')}
                </span>
              ) : (
                <span className="font-mono text-muted-foreground tabular-nums">
                  {t('owner.detail.codeRemaining', { time: formatCountdown(remainingMs) })}
                </span>
              )}
            </div>
          </div>
        ) : (
          <div className="rounded-surface border border-dashed border-border bg-muted/20 px-4 py-6 text-center text-sm text-muted-foreground">
            {t('owner.detail.codeEmpty')}
          </div>
        )}

        <Button
          className="w-full"
          size="lg"
          disabled={generateMutation.isPending}
          onClick={() => generateMutation.mutate()}
        >
          {generateMutation.isPending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <RefreshCw className="size-4" />
          )}
          <span>
            {generateMutation.isPending
              ? t('owner.detail.generatingCode')
              : t('owner.detail.generateCode')}
          </span>
        </Button>
      </CardContent>
    </Card>
  )
}

function AddStaffUserDialog({ appId, pharmacyName }: { appId: string; pharmacyName: string }) {
  const [open, setOpen] = useState(false)
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: (input: { username: string; password: string }) =>
      createStaffUser({
        username: input.username,
        password: input.password,
        app_id: appId,
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ownerQueryKeys.pharmacyDetail(appId) })
      toast.success(t('owner.detail.userCreated'))
      setOpen(false)
      form.reset()
    },
    onError: (error) => {
      const message =
        error instanceof ApiError && error.serverMessage
          ? error.serverMessage
          : t('common.genericError')
      toast.error(message)
    },
  })

  const form = useForm({
    defaultValues: {
      username: '',
      password: '',
    },
    validators: {
      onSubmit: CreateStaffUserSchema,
    },
    onSubmit: async ({ value }) => {
      await mutation.mutateAsync({
        username: value.username.trim(),
        password: value.password,
      })
    },
  })

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <UserPlus className="size-4" />
          <span>{t('owner.detail.addUser')}</span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('owner.detail.addUserTitle')}</DialogTitle>
          <DialogDescription>
            {t('owner.detail.addUserDesc', { pharmacy: pharmacyName })}
          </DialogDescription>
        </DialogHeader>

        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault()
            event.stopPropagation()
            void form.handleSubmit()
          }}
        >
          <form.Field name="username">
            {(field) => {
              const error = field.state.meta.errors[0]?.message
              return (
                <FormField
                  htmlFor="staff-username"
                  label={t('auth.usernameLabel')}
                  hint={t('auth.usernameHint')}
                  error={error}
                  required
                >
                  <Input
                    id="staff-username"
                    name={field.name}
                    placeholder="kasir01"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={Boolean(error)}
                  />
                </FormField>
              )
            }}
          </form.Field>

          <form.Field name="password">
            {(field) => {
              const error = field.state.meta.errors[0]?.message
              return (
                <FormField
                  htmlFor="staff-password"
                  label={t('auth.passwordLabel')}
                  error={error}
                  required
                >
                  <Input
                    id="staff-password"
                    name={field.name}
                    type="password"
                    placeholder={t('auth.passwordPlaceholder')}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={Boolean(error)}
                  />
                </FormField>
              )
            }}
          </form.Field>

          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              {t('common.cancel')}
            </Button>
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? <Loader2 className="size-4 animate-spin" /> : null}
              <span>{t('owner.detail.addUser')}</span>
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
