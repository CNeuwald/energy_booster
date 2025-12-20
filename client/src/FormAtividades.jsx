import React, { useState, useEffect } from 'react'

function FormAtividades({ onAdd, onEdit, atividadeParaEditar, modoEdicao }) {
  const [form, setForm] = useState({
    titulo: '',
    periodicidade: '',
    duracao: '',
    categoria: ''
  })

  useEffect(() => {
    if (modoEdicao && atividadeParaEditar) {
      setForm({
        titulo: atividadeParaEditar.titulo,
        periodicidade: atividadeParaEditar.periodicidade,
        duracao: atividadeParaEditar.duracao,
        categoria: atividadeParaEditar.categoria
      })
    }
  }, [modoEdicao, atividadeParaEditar])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.titulo.trim()) {
      alert("O campo 'Atividade' é obrigatório.")
      return
    }

    if (modoEdicao) {
      onEdit(atividadeParaEditar.id, form)
    } else {
      const novaAtividade = {
        id: crypto.randomUUID(),
        titulo: form.titulo,
        periodicidade: form.periodicidade,
        duracao: form.duracao,
        categoria: form.categoria
      }
      onAdd(novaAtividade)
    }

    setForm({
      titulo: '',
      periodicidade: '',
      duracao: '',
      categoria: ''
    })
  }

  return (
    <form onSubmit={handleSubmit} className="form-atividades">
      <input
        name="titulo"
        placeholder="Atividade"
        value={form.titulo}
        onChange={handleChange}
        required
      />
      <input
        name="periodicidade"
        placeholder="Periodicidade"
        value={form.periodicidade}
        onChange={handleChange}
      />
      <input
        name="duracao"
        placeholder="Duração"
        value={form.duracao}
        onChange={handleChange}
      />
      <input
        name="categoria"
        placeholder="Categoria"
        value={form.categoria}
        onChange={handleChange}
      />

      <button type="submit">
        {modoEdicao ? 'Salvar Alterações' : 'Adicionar'}
      </button>
    </form>
  )
}

export default FormAtividades
