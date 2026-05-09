import { describe, expect, it } from 'vitest'
import { calcular } from './operaciones'

describe('Operaciones de calculadora', () => {
  it('suma dos números correctamente', () => {
    expect(calcular(5, 3, '+')).toBe(8)
    expect(calcular(-5, 3, '+')).toBe(-2)
    expect(calcular(5, -3, '+')).toBe(2)
    expect(calcular(5.5, 3.3, '+')).toBeCloseTo(8.8)
  })

  it('resta dos números correctamente', () => {
    expect(calcular(5, 3, '-')).toBe(2)
    expect(calcular(-5, 3, '-')).toBe(-8)
    expect(calcular(5, -3, '-')).toBe(8)
    expect(calcular(5.5, 3.3, '-')).toBeCloseTo(2.2)
  })

  it('multiplica dos números correctamente', () => {
    expect(calcular(5, 3, '*')).toBe(15)
    expect(calcular(-5, 3, '*')).toBe(-15)
    expect(calcular(5, -3, '*')).toBe(-15)
    expect(calcular(-5, -3, '*')).toBe(15)
    expect(calcular(5.5, 2, '*')).toBe(11)
  })

  it('divide dos números correctamente', () => {
    expect(calcular(6, 3, '/')).toBe(2)
    expect(calcular(-6, 3, '/')).toBe(-2)
    expect(calcular(6, -3, '/')).toBe(-2)
    expect(calcular(-6, -3, '/')).toBe(2)
    expect(calcular(5, 2, '/')).toBe(2.5)
  })

  it('maneja la división por cero', () => {
    expect(calcular(5, 0, '/')).toBe(0)
  })

  it('devuelve el segundo número cuando la operación es inválida', () => {
    expect(calcular(5, 3, 'operación inválida')).toBe(3)
  })
})
