import { useState, useEffect } from 'react'
import CampoNome from './components/CampoNome'
import Saudacao from './components/Saudacao'
import Formulario from './components/Formulario'
import Lista from './components/Lista'
import Cronometro from './components/Cronometro'

export default function App() {
  // Parte 1: estado compartilhado entre os irmãos CampoNome e Saudacao
  const [nome, setNome] = useState('')

  // Parte 2: a lista de tarefas fica no PAI
  const [tarefas, setTarefas] = useState([])

  function adicionarTarefa(texto) {
    setTarefas([...tarefas, { id: Date.now(), texto, concluida: false }])
  }

  function concluirTarefa(id) {
    setTarefas(
      tarefas.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t))
    )
  }

  function removerTarefa(id) {
    setTarefas(tarefas.filter((t) => t.id !== id))
  }

  const pendentes = tarefas.filter((t) => !t.concluida).length

  // useEffect: atualiza o título da aba sempre que o número de pendentes mudar
  useEffect(() => {
    document.title = `${pendentes} tarefa${pendentes === 1 ? '' : 's'} pendente${pendentes === 1 ? '' : 's'}`
  }, [pendentes])

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto flex max-w-3xl flex-col gap-8">
        <h1 className="text-3xl font-bold text-gray-900">Gerenciador de Tarefas da Manu ✅</h1>

        {/* Parte 3: cronômetro com setInterval e cleanup */}
        <Cronometro />

        <section className="rounded-xl bg-white p-6 shadow-md flex flex-col gap-3">
          <h2 className="text-xl font-bold">Parte 1 – Elevando o estado</h2>
          <CampoNome nome={nome} onMudarNome={setNome} />
          <Saudacao nome={nome} />
        </section>

        <section className="rounded-xl bg-white p-6 shadow-md flex flex-col gap-4">
          <h2 className="text-xl font-bold">Minhas tarefas</h2>
          <Formulario onAdicionar={adicionarTarefa} />
          <Lista tarefas={tarefas} onConcluir={concluirTarefa} onRemover={removerTarefa} />
          <p className="text-sm text-gray-600">{pendentes} pendente(s)</p>
        </section>
      </div>
    </main>
  )
}