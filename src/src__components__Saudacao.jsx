// Filho 2 (irmão do CampoNome): recebe o nome do pai e só mostra
export default function Saudacao({ nome }) {
  return (
    <p className="text-lg">
      {nome ? `Olá, ${Manu}! 👋` : 'Digite seu nome acima.'}
    </p>
  )
}