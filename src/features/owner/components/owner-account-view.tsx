import { useQuery } from '@tanstack/react-query'
import { User } from 'lucide-react'
import { PageHeader } from '#/components/layout/page-header'
import { Button } from '#/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '#/components/ui/card'
import { EmptyState, Skeleton } from '#/components/ui/empty-state'
import { ownerProfileQueryOptions } from '#/features/owner/queries'
import { formatDateId } from '#/lib/format'
import { t } from '#/lib/i18n/index'

export function OwnerAccountView() {
  const { data: profile, isPending, isError, refetch } = useQuery(ownerProfileQueryOptions)

  return (
    <div className="space-y-6">
      <PageHeader title={t('owner.account.title')} description={t('owner.account.desc')} />

      {isPending ? (
        <Skeleton className="h-48 max-w-2xl rounded-xl" />
      ) : isError || !profile ? (
        <EmptyState
          icon={<User className="size-5" />}
          title={t('common.genericError')}
          description={t('owner.account.desc')}
          action={
            <Button variant="outline" onClick={() => void refetch()}>
              {t('common.retry')}
            </Button>
          }
        />
      ) : (
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>{profile.username}</CardTitle>
          </CardHeader>
          <CardContent className="divide-y divide-border">
            <div className="flex flex-col gap-1 py-3 first:pt-0 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-sm text-muted-foreground">
                {t('owner.account.usernameLabel')}
              </span>
              <span className="text-sm font-medium text-foreground">{profile.username}</span>
            </div>
            <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-sm text-muted-foreground">{t('owner.account.emailLabel')}</span>
              <span className="text-sm font-medium text-foreground">{profile.email}</span>
            </div>
            <div className="flex flex-col gap-1 py-3 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-sm text-muted-foreground">
                {t('owner.account.joinedLabel')}
              </span>
              <span className="text-sm font-medium text-foreground">
                {formatDateId(profile.created_at)}
              </span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
