import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { OwnerLoginSchema, PharmacyConnectSchema } from '#/features/auth/schemas'
import { DrugCategoryBadge } from '#/features/products/components/drug-category-badge'

describe('auth schemas', () => {
  it('validates 6-character hex pharmacy connection codes', () => {
    expect(PharmacyConnectSchema.safeParse({ code: 'a1b2c3' }).success).toBe(true)
    expect(PharmacyConnectSchema.safeParse({ code: 'ABCDEF' }).success).toBe(true)
    expect(PharmacyConnectSchema.safeParse({ code: '12345' }).success).toBe(false)
    expect(PharmacyConnectSchema.safeParse({ code: 'zzzzzz' }).success).toBe(false)
  })

  it('rejects owner login passwords containing spaces', () => {
    const result = OwnerLoginSchema.safeParse({
      email: 'owner@apotek.id',
      password: 'has space',
    })
    expect(result.success).toBe(false)
  })
})

describe('DrugCategoryBadge', () => {
  it('renders Indonesian drug classification codes with accessible titles', () => {
    render(
      <div>
        <DrugCategoryBadge code="OB" name="Obat Bebas" />
        <DrugCategoryBadge code="OBT" name="Obat Bebas Terbatas" />
        <DrugCategoryBadge code="OK" name="Obat Keras" />
      </div>,
    )

    expect(screen.getByText('OB')).toBeInTheDocument()
    expect(screen.getByText('OBT')).toBeInTheDocument()
    expect(screen.getByText('OK')).toBeInTheDocument()
  })
})
