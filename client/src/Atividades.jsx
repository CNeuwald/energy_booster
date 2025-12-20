import React, { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import FormAtividades from './FormAtividades'
import ListaAtividades from './ListaAtividades'

function Atividades() {
  const { atividades = [], setAtividades, editarAtividade } = useOutletContext()

  const [modoEdicao, setModoEdicao] = useState(false)
  const [atividadeParaEditar, setAtividadeParaEditar] = useState(null)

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

  const iniciarEdicao = (atividade) => {
    setModoEdicao(true)
    setAtividadeParaEditar(atividade)
  }

  const handleEdit = (id, novosDados) => {
    editarAtividade(id, novosDados)
    setModoEdicao(false)
    setAtividadeParaEditar(null)
  }

  return (
    <>
      <FormAtividades
        onAdd={handleAdd}
        onEdit={handleEdit}
        modoEdicao={modoEdicao}
        atividadeParaEditar={atividadeParaEditar}
      />

      <ListaAtividades
        atividades={atividades}
        onToggle={handleToggle}
        onDelete={handleDelete}
        onEditClick={iniciarEdicao}
      />
    </>
  )
}

export default Atividades