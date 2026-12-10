// Filho 1: não guarda estado, só recebe o valor e a função do pai
export default function CampoNome({ nome, onMudarNome }) {
  return (
    <input
      type="text"
      value={nome}
      onChange={(e) => onMudarNome(e.target.value)}
      placeholder="Digite seu nome"
      className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
    />
  )
}