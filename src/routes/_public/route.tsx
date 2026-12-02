import { createFileRoute, Outlet } from '@tanstack/react-router'
import { requireOwnerGuest } from '#/features/auth/guards'

export const Route = createFileRoute('/_public')({
  beforeLoad: async ({ context }) => {
    await requireOwnerGuest(context.queryClient)
  },
  component: () => <Outlet />,
})
