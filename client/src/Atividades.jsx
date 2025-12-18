import React from 'react'
import { useOutletContext } from 'react-router-dom'
import FormAtividades from './FormAtividades'
import ListaAtividades from './ListaAtividades'

function Atividades() {
  // Consome o contexto vindo do App.jsx
  const { atividades = [], setAtividades } = useOutletContext()

  const handleAdd = (atividade) => {
    const nova = { ...atividade, id: Date.now(), concluida: false }
    setAtividades([...atividades, nova])
  }

  const handleToggle = (id) => {
    setAtividades(
      atividades.map(a =>
        a.id === id ? { ...a, concluida: !a.concluida } : a
      )
    )
  }

  const handleDelete = (id) => {
    setAtividades(atividades.filter(a => a.id !== id))
  }

  return (
    <>
      <FormAtividades onAdd={handleAdd} />
      <ListaAtividades
        atividades={atividades}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    </>
  )
}

export default Atividades
