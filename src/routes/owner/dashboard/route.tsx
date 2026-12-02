import { createFileRoute, Outlet } from '@tanstack/react-router'
import { OwnerShell } from '#/features/owner/components/owner-shell'

export const Route = createFileRoute('/owner/dashboard')({
  component: () => (
    <OwnerShell>
      <Outlet />
    </OwnerShell>
  ),
})
