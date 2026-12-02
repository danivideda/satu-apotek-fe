import { idDictionary } from '#/lib/i18n/id'

type NestedKeyOf<TObj extends Record<string, unknown>> = {
  [TKey in keyof TObj & string]: TObj[TKey] extends Record<string, unknown>
    ? `${TKey}.${NestedKeyOf<TObj[TKey]>}`
    : TKey
}[keyof TObj & string]

export type TranslationKey = NestedKeyOf<typeof idDictionary>

const dictionaries = {
  id: idDictionary,
} as const

export type Locale = keyof typeof dictionaries

const ACTIVE_LOCALE: Locale = 'id'

function resolvePath(obj: Record<string, unknown>, path: string): string {
  let current: unknown = obj
  for (const segment of path.split('.')) {
    if (current && typeof current === 'object' && segment in current) {
      current = (current as Record<string, unknown>)[segment]
    } else {
      return path
    }
  }
  return typeof current === 'string' ? current : path
}

export function t(
  key: TranslationKey,
  params?: Record<string, string | number>,
  locale: Locale = ACTIVE_LOCALE,
): string {
  const template = resolvePath(dictionaries[locale] as Record<string, unknown>, key)
  if (!params) return template
  return template.replace(/\{(\w+)\}/g, (_match, name: string) =>
    name in params ? String(params[name]) : `{${name}}`,
  )
}
