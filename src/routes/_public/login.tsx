import { createFileRoute } from '@tanstack/react-router'
import { OwnerLoginView } from '#/features/auth/components/owner-login-view'

export const Route = createFileRoute('/_public/login')({
  component: OwnerLoginView,
})
