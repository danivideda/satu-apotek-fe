import { Moon, Sun } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { t } from '#/lib/i18n/index'
import { useTheme } from '#/lib/theme'

export function ThemeToggle() {
  const { resolvedTheme, toggleTheme } = useTheme()

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={t('common.switchTheme')}
      title={t('common.switchTheme')}
    >
      {resolvedTheme === 'dark' ? (
        <Sun className="size-4 text-muted-foreground" />
      ) : (
        <Moon className="size-4 text-muted-foreground" />
      )}
    </Button>
  )
}
