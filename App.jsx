import { useEffect, useState } from 'react'

function App() {
  const [estados, setEstados] = useState([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    fetch('https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome')
      .then((response) => response.json())
      .then((dados) => {
        const ordenados = [...dados].sort((a, b) =>
          a.nome.localeCompare(b.nome, 'pt-BR')
        )
        setEstados(ordenados)
        setCarregando(false)
      })
      .catch((erro) => {
        console.error('Erro ao carregar estados:', erro)
        setCarregando(false)
      })
  }, [])

  return (
    <div className="caixa">
      <h1>Estados Brasileiros</h1>
      {carregando ? (
        <p className="text-center text-muted">Carregando...</p>
      ) : (
        <ul>
          {estados.map((estado) => (
            <li key={estado.id}>
              {estado.nome} ({estado.sigla})
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default App
