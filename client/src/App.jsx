import React, { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import Rodape from './Rodape'
import Navbar from './components/Navbar'
import './App.css'

function App() {
  // Estado inicial: já carrega do LocalStorage
  const [atividades, setAtividades] = useState(() => {
    const dadosSalvos = localStorage.getItem('atividades')
    return dadosSalvos ? JSON.parse(dadosSalvos) : []
  })

  // Sempre que atividades mudar, salva no LocalStorage
  useEffect(() => {
    localStorage.setItem('atividades', JSON.stringify(atividades))
  }, [atividades])

  // Função para editar atividade
  const editarAtividade = (id, novosDados) => {
    const atualizadas = atividades.map(a =>
      a.id === id ? { ...a, ...novosDados } : a
    )
    setAtividades(atualizadas)
  }

  // Função para limpar todas as atividades
  const limparAtividades = () => {
    setAtividades([])
    localStorage.removeItem('atividades')
  }

  return (
    <div className="app-container">
      <aside className="faixa-lateral">
        <img src="/logo.png" alt="Logo" className="logo" />
        <h2>Bem-vindo(a)!</h2>
        <p>Este é o seu espaço para construir uma rotina mais saudável e equilibrada.</p>
        <p className="espaco"></p>
        <p>Vamos juntos transformar pequenas ações em grandes mudanças!</p>
        <p>
          Nosso objetivo é ajudar você a criar listas de atividades baseadas em metas simples e
          alcançáveis, que vão se transformar em hábitos positivos para o seu bem-estar físico e
          emocional.
        </p>
      </aside>

      <div className="conteudo-wrapper">
        <Navbar />

        <main className="conteudo-principal">
          <div className="texto-central">
            <h3>Reflita e defina a sua meta</h3>
            <p>Quais atividades que lhe motivam e transmitem sensação de felicidade?</p>
            <p>Que pequenas ações podem trazer mais energia e bem-estar?</p>
            <p>Que hábitos ou rotinas você gostaria de desenvolver ou aprimorar?</p>
            <p>Liste suas atividades abaixo e comece a transformar sua rotina hoje mesmo!</p>
          </div>

          <Outlet context={{ atividades, setAtividades, editarAtividade }} />
        </main>

        {/* Rodapé centralizado */}
        <Rodape />
      </div>
    </div>
  )
}

export default App
