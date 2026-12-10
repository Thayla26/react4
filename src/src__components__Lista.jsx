// Filho 2: recebe o array de tarefas do pai e só mostra
export default function Lista({ tarefas, onConcluir, onRemover }) {
  if (tarefas.length === 0) {
    return <p className="text-gray-500">Nenhuma tarefa ainda. Adicione uma acima!</p>
  }

  return (
    <ul className="flex flex-col gap-2">
      {tarefas.map((tarefa) => (
        <li
          key={tarefa.id}
          className="flex items-center justify-between rounded-lg border border-gray-200 px-3 py-2"
        >
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={tarefa.concluida}
              onChange={() => onConcluir(tarefa.id)}
            />
            <span className={tarefa.concluida ? 'text-gray-400 line-through' : ''}>
              {tarefa.texto}
            </span>
          </label>
          <button
            onClick={() => onRemover(tarefa.id)}
            className="rounded-lg bg-red-500 px-3 py-1 text-sm font-semibold text-white hover:bg-red-600"
          >
            Remover
          </button>
        </li>
      ))}
    </ul>
  )
}