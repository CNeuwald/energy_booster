import React from 'react'
import { Outlet } from 'react-router-dom'
import Rodape from './Rodape'
import Navbar from './components/Navbar';

import './App.css'

function App() {
  return (
    <div className="app-container">
      {/* Sidebar */}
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

      {/* Conteúdo principal */}
      <div className="conteudo-wrapper">
        <Navbar />
        <main className="conteudo-principal">
          <div className="texto-central">
            <h3>Reflita e defina a sua meta</h3>
            <p>Quais atividades que lhe motivam e transmitem sensação de felicidade?</p>
            <p>Que pequenas ações podem trazer mais energia e bem-estar?</p>
            <p>Que hábitos ou rotinas você gostaria de desenvolver ou aprimorar?</p>
          </div>

          {/* Aqui o conteúdo muda conforme a rota */}
          <Outlet />
        </main>

        {/* Rodapé fixo */}
        <Rodape />
      </div>
    </div>
  )
}

export default App
