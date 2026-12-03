import { useForm } from '@tanstack/react-form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { Loader2, PlugZap } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '#/components/ui/button'
import { FormField } from '#/components/ui/form-field'
import { Input } from '#/components/ui/input'
import { connectPharmacy } from '#/features/auth/api'
import { AuthShell } from '#/features/auth/components/auth-shell'
import { PharmacyConnectSchema } from '#/features/auth/schemas'
import { t } from '#/lib/i18n/index'

export function PharmacyConnectView() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: connectPharmacy,
    onSuccess: async () => {
      queryClient.removeQueries()
      toast.success(t('pharmacy.connectSuccess'))
      await navigate({ to: '/app/landing', replace: true })
    },
    onError: () => {
      toast.error(t('pharmacy.connectError'))
    },
  })

  const form = useForm({
    defaultValues: {
      code: '',
    },
    validators: {
      onSubmit: PharmacyConnectSchema,
    },
    onSubmit: async ({ value }) => {
      await mutation.mutateAsync(value)
    },
  })

  return (
    <AuthShell
      title={t('pharmacy.connectTitle')}
      description={t('pharmacy.connectDesc')}
      subtitle={t('brand.pharmacyApp')}
    >
      <form
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          event.stopPropagation()
          void form.handleSubmit()
        }}
      >
        <form.Field name="code">
          {(field) => {
            const error = field.state.meta.errors[0]?.message
            return (
              <FormField
                htmlFor="pharmacy-connect-code"
                label={t('pharmacy.connectCodeLabel')}
                hint={t('pharmacy.connectCodeHint')}
                error={error}
                required
              >
                <Input
                  id="pharmacy-connect-code"
                  name={field.name}
                  maxLength={6}
                  autoComplete="off"
                  placeholder={t('pharmacy.connectCodePlaceholder')}
                  className="h-12 text-center font-mono text-xl tracking-[0.25em] uppercase"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value.trim())}
                  aria-invalid={Boolean(error)}
                />
              </FormField>
            )
          }}
        </form.Field>

        <Button type="submit" size="lg" className="mt-1 w-full" disabled={mutation.isPending}>
          {mutation.isPending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <PlugZap className="size-4" />
          )}
          <span>{t('pharmacy.connectSubmit')}</span>
        </Button>
      </form>
    </AuthShell>
  )
}
