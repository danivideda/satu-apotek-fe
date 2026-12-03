import { useForm } from '@tanstack/react-form'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight, Building2, Loader2, MapPin, Plus } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { PageHeader } from '#/components/layout/page-header'
import { Button } from '#/components/ui/button'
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
import { createPharmacy } from '#/features/owner/api'
import { ownerPharmaciesQueryOptions, ownerQueryKeys } from '#/features/owner/queries'
import { CreatePharmacySchema } from '#/features/owner/schemas'
import { t } from '#/lib/i18n/index'

export function PharmaciesView() {
  const { data: pharmacies, isPending, isError, refetch } = useQuery(ownerPharmaciesQueryOptions)

  return (
    <div className="space-y-6">
      <PageHeader
        title={t('owner.pharmaciesTitle')}
        description={t('owner.pharmaciesDesc')}
        actions={<CreatePharmacyDialog />}
      />

      {isPending ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {['a', 'b', 'c'].map((slot) => (
            <Skeleton key={`pharmacy-skeleton-${slot}`} className="h-36 rounded-xl" />
          ))}
        </div>
      ) : isError ? (
        <EmptyState
          icon={<Building2 className="size-5" />}
          title={t('common.genericError')}
          description={t('owner.pharmaciesDesc')}
          action={
            <Button variant="outline" onClick={() => void refetch()}>
              {t('common.retry')}
            </Button>
          }
        />
      ) : pharmacies.length === 0 ? (
        <EmptyState
          icon={<Building2 className="size-5" />}
          title={t('owner.pharmacyEmptyTitle')}
          description={t('owner.pharmacyEmptyDesc')}
          action={<CreatePharmacyDialog />}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pharmacies.map((pharmacy) => (
            <Link
              key={pharmacy.app_id}
              to="/owner/dashboard/pharmacies/$appID"
              params={{ appID: pharmacy.app_id }}
              preload="intent"
              className="group flex flex-col justify-between rounded-xl border border-border bg-card p-5 shadow-xs transition-colors hover:border-primary/50 hover:bg-accent/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                    <Building2 className="size-5" />
                  </div>
                  <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>

                <div>
                  <h2 className="text-base font-semibold tracking-tight text-foreground">
                    {pharmacy.name}
                  </h2>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="size-3.5 shrink-0" />
                    <span className="truncate">
                      {pharmacy.address || t('owner.detail.addressEmpty')}
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-3">
                <span className="text-xs text-muted-foreground">
                  {t('owner.detail.appIdLabel')}
                </span>
                <code className="rounded bg-muted px-2 py-0.5 font-mono text-xs text-foreground tabular-nums">
                  {pharmacy.app_id}
                </code>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

function CreatePharmacyDialog() {
  const [open, setOpen] = useState(false)
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: createPharmacy,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ownerQueryKeys.pharmacies })
      toast.success(t('owner.pharmacyCreated'))
      setOpen(false)
      form.reset()
    },
    onError: () => {
      toast.error(t('common.genericError'))
    },
  })

  const form = useForm({
    defaultValues: {
      apotek_name: '',
    },
    validators: {
      onSubmit: CreatePharmacySchema,
    },
    onSubmit: async ({ value }) => {
      await mutation.mutateAsync({ apotek_name: value.apotek_name.trim() })
    },
  })

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="size-4" />
          <span>{t('owner.addPharmacy')}</span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('owner.addPharmacyTitle')}</DialogTitle>
          <DialogDescription>{t('owner.addPharmacyDesc')}</DialogDescription>
        </DialogHeader>

        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault()
            event.stopPropagation()
            void form.handleSubmit()
          }}
        >
          <form.Field name="apotek_name">
            {(field) => {
              const error = field.state.meta.errors[0]?.message
              return (
                <FormField
                  htmlFor="create-pharmacy-name"
                  label={t('owner.pharmacyNameLabel')}
                  hint={t('owner.pharmacyNameHint')}
                  error={error}
                  required
                >
                  <Input
                    id="create-pharmacy-name"
                    name={field.name}
                    placeholder={t('owner.pharmacyNamePlaceholder')}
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
              <span>{t('owner.addPharmacy')}</span>
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
