import { useState, useEffect } from 'react'

export default function Cronometro() {
  const [segundos, setSegundos] = useState(0)

  useEffect(() => {
    // Liga o timer: a cada 1 segundo, soma 1
    const intervalo = setInterval(() => {
      setSegundos((s) => s + 1)
    }, 1000)

    // Cleanup: quando o componente sai da tela, o timer é desligado
    return () => clearInterval(intervalo)
  }, []) // array vazio = roda só uma vez, quando o componente aparece

  const minutos = Math.floor(segundos / 60)
  const resto = segundos % 60

  return (
    <div className="rounded-xl bg-blue-600 p-4 text-white shadow-md flex items-center justify-between">
      <span className="font-semibold">⏱️ Página aberta há</span>
      <span className="text-2xl font-bold">
        {String(minutos).padStart(2, '0')}:{String(resto).padStart(2, '0')}
      </span>
    </div>
  )
}