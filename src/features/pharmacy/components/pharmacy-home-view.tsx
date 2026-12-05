import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { ArrowRight, Building2, Package, ShoppingCart, User } from 'lucide-react'
import { PageHeader } from '#/components/layout/page-header'
import { Button } from '#/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '#/components/ui/card'
import { pharmacyLandingQueryOptions, userProfileQueryOptions } from '#/features/pharmacy/queries'
import { t } from '#/lib/i18n/index'

export function PharmacyHomeView() {
  const { data: pharmacy } = useQuery(pharmacyLandingQueryOptions)
  const { data: userProfile } = useQuery(userProfileQueryOptions)

  return (
    <div className="space-y-6">
      <PageHeader title={t('pharmacy.home.title')} description={t('pharmacy.home.desc')} />

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardDescription>{t('pharmacy.home.pharmacyLabel')}</CardDescription>
            <Building2 className="size-4 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-xl font-bold tracking-tight text-foreground">
              {pharmacy?.name ?? '—'}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardDescription>{t('pharmacy.home.activeStaff')}</CardDescription>
            <User className="size-4 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-xl font-bold tracking-tight text-foreground">
              {userProfile?.username ?? '—'}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="flex flex-col justify-between">
          <CardHeader>
            <div className="mb-2 flex size-10 items-center justify-center rounded-control bg-secondary text-primary">
              <Package className="size-5" />
            </div>
            <CardTitle>{t('pharmacy.home.quickProductsTitle')}</CardTitle>
            <CardDescription>{t('pharmacy.home.quickProductsDesc')}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link to="/app/dashboard/master-produk">
                <span>{t('pharmacy.home.quickProductsAction')}</span>
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between">
          <CardHeader>
            <div className="mb-2 flex size-10 items-center justify-center rounded-control bg-secondary text-primary">
              <ShoppingCart className="size-5" />
            </div>
            <CardTitle>{t('pharmacy.home.quickSalesTitle')}</CardTitle>
            <CardDescription>{t('pharmacy.home.quickSalesDesc')}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" asChild>
              <Link to="/app/dashboard/penjualan">
                <span>{t('pharmacy.home.quickSalesAction')}</span>
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
