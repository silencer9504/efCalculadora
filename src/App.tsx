import { type FormEvent, useState } from 'react'
import { calcular } from './operaciones'
import './App.css'

type Operador = '+' | '-' | '*' | '/'

type Operacion = {
  numero1: number
  numero2: number
  operador: Operador
  resultado: number
}

function App() {
  const [numero1, setNumero1] = useState('')
  const [numero2, setNumero2] = useState('')
  const [operador, setOperador] = useState<Operador>('+')
  const [resultado, setResultado] = useState<number | null>(null)
  const [historial, setHistorial] = useState<Operacion[]>([])
  const [temaOscuro, setTemaOscuro] = useState(false)

  const manejarCalculo = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const valor1 = Number(numero1)
    const valor2 = Number(numero2)
    const nuevoResultado = calcular(valor1, valor2, operador)

    setResultado(nuevoResultado)
    setHistorial((operaciones) => [
      {
        numero1: valor1,
        numero2: valor2,
        operador,
        resultado: nuevoResultado,
      },
      ...operaciones,
    ])
  }

  return (
    <main className={temaOscuro ? 'app app-oscura' : 'app'}>
      <section className="calculadora">
        <div className="encabezado">
          <h1>Calculadora</h1>
          <label className="tema">
            <span>Modo oscuro</span>
            <input
              checked={temaOscuro}
              onChange={() => setTemaOscuro((valor) => !valor)}
              type="checkbox"
            />
          </label>
        </div>

        <form className="formulario" onSubmit={manejarCalculo}>
          <label>
            Número 1
            <input
              onChange={(event) => setNumero1(event.target.value)}
              required
              step="any"
              type="number"
              value={numero1}
            />
          </label>

          <label>
            Operador
            <select
              onChange={(event) => setOperador(event.target.value as Operador)}
              value={operador}
            >
              <option value="+">+</option>
              <option value="-">-</option>
              <option value="*">*</option>
              <option value="/">/</option>
            </select>
          </label>

          <label>
            Número 2
            <input
              onChange={(event) => setNumero2(event.target.value)}
              required
              step="any"
              type="number"
              value={numero2}
            />
          </label>

          <button type="submit">Calcular</button>
        </form>

        <div className="resultado">
          <span>Resultado</span>
          <strong>{resultado ?? '0'}</strong>
        </div>

        <div className="historial">
          <h2>Historial</h2>
          {historial.length === 0 ? (
            <p>No hay operaciones realizadas.</p>
          ) : (
            <ul>
              {historial.map((operacion, indice) => (
                <li key={`${operacion.numero1}-${operacion.operador}-${operacion.numero2}-${indice}`}>
                  {operacion.numero1} {operacion.operador} {operacion.numero2} ={' '}
                  {operacion.resultado}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  )
}

export default App
