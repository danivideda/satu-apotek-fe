import { createFileRoute, Outlet } from '@tanstack/react-router'
import { requireOwnerAuth } from '#/features/auth/guards'
import { ownerProfileQueryOptions } from '#/features/owner/queries'

export const Route = createFileRoute('/owner')({
  beforeLoad: async ({ context }) => {
    await requireOwnerAuth(context.queryClient)
  },
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(ownerProfileQueryOptions)
  },
  component: () => <Outlet />,
})
