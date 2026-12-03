import { createFileRoute } from '@tanstack/react-router'
import { OwnerRegisterView } from '#/features/auth/components/owner-register-view'

export const Route = createFileRoute('/_public/register')({
  component: OwnerRegisterView,
})
