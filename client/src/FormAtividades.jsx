import React, { useState } from 'react'

function FormAtividades({ onAdd }) {
  const [form, setForm] = useState({
    titulo: '',
    periodicidade: '',
    duracao: '',
    categoria: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.titulo) return
    onAdd(form)
    setForm({ titulo: '', periodicidade: '', duracao: '', categoria: '' })
  }

  return (
    <form onSubmit={handleSubmit} className="form-atividades">
      <input name="titulo" placeholder="Atividade" value={form.titulo} onChange={handleChange} />
      <input name="periodicidade" placeholder="Periodicidade" value={form.periodicidade} onChange={handleChange} />
      <input name="duracao" placeholder="Duração" value={form.duracao} onChange={handleChange} />
      <input name="categoria" placeholder="Categoria" value={form.categoria} onChange={handleChange} />
      <button type="submit">Adicionar</button>
    </form>
  )
}

export default FormAtividades
