import { useState } from 'react'

// Filho 1: recebe a função do pai e chama ela quando o usuário adiciona uma tarefa
export default function Formulario({ onAdicionar }) {
  const [texto, setTexto] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (texto.trim() === '') return
    onAdicionar(texto) // manda a tarefa pra cima, pro App
    setTexto('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Nova tarefa..."
        className="flex-1 rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
      />
      <button
        type="submit"
        className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
      >
        Adicionar
      </button>
    </form>
  )
}