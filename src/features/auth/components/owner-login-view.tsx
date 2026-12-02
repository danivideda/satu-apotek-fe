import { useForm } from '@tanstack/react-form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Link, useNavigate } from '@tanstack/react-router'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '#/components/ui/button'
import { FormField } from '#/components/ui/form-field'
import { Input } from '#/components/ui/input'
import { loginOwner } from '#/features/auth/api'
import { AuthShell } from '#/features/auth/components/auth-shell'
import { OwnerLoginSchema } from '#/features/auth/schemas'
import { ApiError } from '#/lib/api-client'
import { t } from '#/lib/i18n/index'

export function OwnerLoginView() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: loginOwner,
    onSuccess: async () => {
      queryClient.removeQueries()
      toast.success(t('auth.ownerLoginSuccess'))
      await navigate({ to: '/owner/dashboard/pharmacies', replace: true })
    },
    onError: (error) => {
      const message =
        error instanceof ApiError && error.status === 400
          ? t('auth.ownerLoginError')
          : t('common.genericError')
      toast.error(message)
    },
  })

  const form = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
    validators: {
      onSubmit: OwnerLoginSchema,
    },
    onSubmit: async ({ value }) => {
      await mutation.mutateAsync(value)
    },
  })

  return (
    <AuthShell
      title={t('auth.ownerLoginTitle')}
      description={t('auth.ownerLoginDesc')}
      footer={
        <>
          {t('auth.noAccountPrompt')}{' '}
          <Link to="/register" className="font-semibold text-primary hover:underline">
            {t('auth.registerLink')}
          </Link>
        </>
      }
    >
      <form
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          event.stopPropagation()
          void form.handleSubmit()
        }}
      >
        <form.Field name="email">
          {(field) => {
            const error = field.state.meta.errors[0]?.message
            return (
              <FormField
                htmlFor="owner-login-email"
                label={t('auth.emailLabel')}
                error={error}
                required
              >
                <Input
                  id="owner-login-email"
                  name={field.name}
                  type="email"
                  autoComplete="email"
                  placeholder={t('auth.emailPlaceholder')}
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
                htmlFor="owner-login-password"
                label={t('auth.passwordLabel')}
                error={error}
                required
              >
                <Input
                  id="owner-login-password"
                  name={field.name}
                  type="password"
                  autoComplete="current-password"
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

        <Button type="submit" size="lg" className="mt-2 w-full" disabled={mutation.isPending}>
          {mutation.isPending ? <Loader2 className="size-4 animate-spin" /> : null}
          <span>{t('auth.ownerLoginSubmit')}</span>
        </Button>
      </form>
    </AuthShell>
  )
}
