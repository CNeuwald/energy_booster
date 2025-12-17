import React, { useState } from 'react'
import FormAtividades from './FormAtividades'
import ListaAtividades from './ListaAtividades'

function Atividades() {
  const [atividades, setAtividades] = useState([])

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

