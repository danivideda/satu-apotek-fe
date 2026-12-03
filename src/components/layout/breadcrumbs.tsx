import { isMatch, Link, useMatches } from '@tanstack/react-router'
import { ChevronRight } from 'lucide-react'
import { Fragment } from 'react'

export function Breadcrumbs() {
  const matches = useMatches()

  const items = matches
    .filter((match) => isMatch(match, 'loaderData.label'))
    .map((match) => ({
      label: String(match.loaderData?.label ?? ''),
      href: match.pathname,
    }))

  if (items.length === 0) return null

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm">
      {items.map((item, index) => {
        const isLast = index === items.length - 1
        return (
          <Fragment key={item.href}>
            {index > 0 ? (
              <ChevronRight className="size-3.5 shrink-0 text-muted-foreground/70" />
            ) : null}
            {isLast ? (
              <span className="font-medium text-foreground">{item.label}</span>
            ) : (
              <Link
                to={item.href}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            )}
          </Fragment>
        )
      })}
    </nav>
  )
}
