import React, { useState } from 'react'

function FormAtividades({ onAdd }) {
  const [form, setForm] = useState({
    titulo: '',
    periodicidade: '',
    duracao: '',
    categoria: ''
  })

  // Atualiza os campos conforme o usuário digita
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // Envia o formulário
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.titulo.trim()) {
      alert("O campo 'Atividade' é obrigatório.")
      return
    }

    // Cria objeto da nova atividade
    const novaAtividade = {
      titulo: form.titulo,
      periodicidade: form.periodicidade,
      duracao: form.duracao,
      categoria: form.categoria
    }

    // Chama função recebida via props
    onAdd(novaAtividade)

    // Reseta o formulário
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
      <button type="submit">Adicionar</button>
    </form>
  )
}

export default FormAtividades