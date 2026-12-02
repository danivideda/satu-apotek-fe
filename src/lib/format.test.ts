import { describe, expect, it } from 'vitest'
import { formatCountdown, formatRupiah } from '#/lib/format'
import { t } from '#/lib/i18n/index'

describe('format helpers', () => {
  it('formats IDR currency values cleanly', () => {
    expect(formatRupiah(15000)).toContain('15.000')
    expect(formatRupiah('2500')).toContain('2.500')
    expect(formatRupiah(null)).toBe('Rp 0')
  })

  it('formats countdown milliseconds into HH:MM:SS', () => {
    expect(formatCountdown(3_661_000)).toBe('01:01:01')
    expect(formatCountdown(0)).toBe('00:00:00')
    expect(formatCountdown(-5000)).toBe('00:00:00')
  })
})

describe('i18n helper', () => {
  it('resolves nested Indonesian translation keys with interpolation', () => {
    expect(t('brand.name')).toBe('Satu Apotek')
    expect(t('common.pageOf', { page: 2, total: 5 })).toBe('Halaman 2 dari 5')
  })
})
