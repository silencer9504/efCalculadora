export function calcular(numero1: number, numero2: number, operador: string) {
  if (operador === '+') {
    return numero1 + numero2
  }

  if (operador === '-') {
    return numero1 - numero2
  }

  if (operador === '*') {
    return numero1 * numero2
  }

  if (operador === '/') {
    return numero2 === 0 ? 0 : numero1 / numero2
  }

  return numero2
}
