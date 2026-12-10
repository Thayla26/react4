Projeto entregavel4-tarefas — Atualizado para Thayla

Abaixo estão reunidos os arquivos atualizados do projeto (src/App.jsx, src/components/Saudacao.jsx e o novo README.md), garantindo que todas as referências estejam alinhadas com a Thayla.

1. Novo README.md

# ✅ Gerenciador de Tarefas da Thayla – Lifting State Up e `useEffect`

Olá! Eu sou a **Thayla** e este é o meu **Entregável 4** de Desenvolvimento de Interfaces Dinâmicas e Reativas.

Desenvolvi uma aplicação de gerenciamento de tarefas em **React** (com **Vite** e **Tailwind CSS**) focada em compartilhamento de estado entre componentes, efeitos colaterais e controle de ciclo de vida com `useEffect` — acompanhada de um cronômetro que exibe há quanto tempo a página está aberta ⏱️.

## ▶️ Como executar o projeto

```bash
npm install
npm run dev


🧩 Estrutura e funcionalidades

Parte 1 – Elevando o Estado (Lifting State Up)

Os componentes irmãos CampoNome e Saudacao compartilham o mesmo dado de nome.

O estado fica centralizado no componente pai (App) e é repassado via props, mantendo a interface sincronizada em tempo real.

Parte 2 – Gerenciador de Tarefas

App (pai): mantém o estado das tarefas, adiciona, alterna o status de concluída e remove itens de forma imutável.

Formulario (filho): captura o texto digitado e dispara onAdicionar para enviar a nova tarefa ao componente pai.

Lista (filho): renderiza as tarefas com checkbox para conclusão, indicação visual de tarefa concluída e botão de remoção.

Título dinâmico da aba (useEffect): atualiza document.title com a contagem de tarefas pendentes sempre que esse valor muda.

Parte 3 – Cronômetro com Cleanup

O componente Cronometro inicia um setInterval dentro do useEffect para incrementar os segundos decorridos.

A função de retorno executa clearInterval, limpando o temporizador quando o componente é desmontado e evitando execuções residuais ou vazamento de memória.

💭 Parte 4 – Reflexão Técnica

O que acontece se omitirmos o array de dependências do useEffect?

O array de dependências define quando o React deve reexecutar o efeito:

Sem array de dependências: o efeito roda após toda renderização. Em um cronômetro que atualiza o estado a cada segundo, isso criaria múltiplos intervalos acumulados a cada ciclo, causando saltos de contagem e consumo desnecessário de recursos.

Com array vazio []: executa apenas na montagem do componente (e limpa na desmontagem), ideal para iniciar o cronômetro uma única vez.

Com dependências específicas ([pendentes]): executa apenas quando o valor monitorado muda, como na atualização do título da aba com o número de tarefas pendentes.

Em resumo: omitir o array de dependências pode gerar efeitos duplicados, perda de performance ou loops de renderização.

Desenvolvido com 💜 por Thayla


## 2. `src/App.jsx`

```jsx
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
        <h1 className="text-3xl font-bold text-gray-900">Gerenciador de Tarefas da Thayla ✅</h1>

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


3. src/components/Saudacao.jsx

// Filho 2 (irmão do CampoNome): recebe o nome do pai e só mostra
export default function Saudacao({ nome }) {
  return (
    <p className="text-lg">
      {nome ? `Olá, ${nome}! 👋` : 'Digite seu nome acima.'}
    </p>
  )
}
