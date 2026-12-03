import { useForm } from '@tanstack/react-form'
import { useMutation } from '@tanstack/react-query'
import { Link, useNavigate } from '@tanstack/react-router'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '#/components/ui/button'
import { FormField } from '#/components/ui/form-field'
import { Input } from '#/components/ui/input'
import { registerOwner } from '#/features/auth/api'
import { AuthShell } from '#/features/auth/components/auth-shell'
import { OwnerRegisterSchema } from '#/features/auth/schemas'
import { t } from '#/lib/i18n/index'

export function OwnerRegisterView() {
  const navigate = useNavigate()

  const mutation = useMutation({
    mutationFn: registerOwner,
    onSuccess: async () => {
      toast.success(t('auth.ownerRegisterSuccess'))
      await navigate({ to: '/login', replace: true })
    },
    onError: () => {
      toast.error(t('auth.ownerRegisterError'))
    },
  })

  const form = useForm({
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    validators: {
      onSubmit: OwnerRegisterSchema,
    },
    onSubmit: async ({ value }) => {
      await mutation.mutateAsync({
        username: value.username.trim(),
        email: value.email.trim(),
        password: value.password,
      })
    },
  })

  return (
    <AuthShell
      title={t('auth.ownerRegisterTitle')}
      description={t('auth.ownerRegisterDesc')}
      footer={
        <>
          {t('auth.hasAccountPrompt')}{' '}
          <Link to="/login" className="font-semibold text-primary hover:underline">
            {t('auth.loginLink')}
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
        <form.Field name="username">
          {(field) => {
            const error = field.state.meta.errors[0]?.message
            return (
              <FormField
                htmlFor="owner-register-username"
                label={t('auth.usernameLabel')}
                hint={t('auth.usernameHint')}
                error={error}
                required
              >
                <Input
                  id="owner-register-username"
                  name={field.name}
                  autoComplete="username"
                  placeholder={t('auth.usernamePlaceholder')}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  aria-invalid={Boolean(error)}
                />
              </FormField>
            )
          }}
        </form.Field>

        <form.Field name="email">
          {(field) => {
            const error = field.state.meta.errors[0]?.message
            return (
              <FormField
                htmlFor="owner-register-email"
                label={t('auth.emailLabel')}
                error={error}
                required
              >
                <Input
                  id="owner-register-email"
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
                htmlFor="owner-register-password"
                label={t('auth.passwordLabel')}
                error={error}
                required
              >
                <Input
                  id="owner-register-password"
                  name={field.name}
                  type="password"
                  autoComplete="new-password"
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

        <form.Field name="confirmPassword">
          {(field) => {
            const error = field.state.meta.errors[0]?.message
            return (
              <FormField
                htmlFor="owner-register-confirm-password"
                label={t('auth.passwordConfirmLabel')}
                error={error}
                required
              >
                <Input
                  id="owner-register-confirm-password"
                  name={field.name}
                  type="password"
                  autoComplete="new-password"
                  placeholder={t('auth.passwordConfirmPlaceholder')}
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
          <span>{t('auth.ownerRegisterSubmit')}</span>
        </Button>
      </form>
    </AuthShell>
  )
}
