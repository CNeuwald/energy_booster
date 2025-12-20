import React from "react";

function ListaAtividades({ atividades, onToggle, onDelete, onEditClick }) {
  return (
    <table className="min-w-full border-collapse border border-gray-300">
      <thead className="bg-gray-100">
        <tr>
          <th className="border border-gray-300 px-4 py-2">Concluída</th>
          <th className="border border-gray-300 px-4 py-2">Título</th>
          <th className="border border-gray-300 px-4 py-2">Periodicidade</th>
          <th className="border border-gray-300 px-4 py-2">Duração</th>
          <th className="border border-gray-300 px-4 py-2">Categoria</th>
          <th className="border border-gray-300 px-4 py-2">Ações</th>
        </tr>
      </thead>
      <tbody>
        {atividades.map((a) => (
          <tr key={a.id} className={a.concluida ? "bg-green-50" : ""}>
            <td className="border border-gray-300 px-4 py-2 text-center">
              <input
                type="checkbox"
                checked={a.concluida}
                onChange={() => onToggle(a.id)}
              />
            </td>

            <td className={`border border-gray-300 px-4 py-2 ${a.concluida ? "line-through text-gray-500" : ""}`}>
              {a.titulo}
            </td>

            <td className="border border-gray-300 px-4 py-2">{a.periodicidade}</td>
            <td className="border border-gray-300 px-4 py-2">{a.duracao}</td>
            <td className="border border-gray-300 px-4 py-2">{a.categoria}</td>

            {/* CORREÇÃO AQUI */}
            <td className="border border-gray-300 px-4 py-2 text-center">
              <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
                
                <button
                  onClick={() => onEditClick(a)}
                  className="btn-edit"
                  title="Editar atividade"
                >
                  <img src="/pencil.png" alt="Editar" className="icon-edit" />
                </button>

                <button
                  onClick={() => onDelete(a.id)}
                  className="btn-delete"
                  title="Excluir atividade"
                >
                  <img src="/trash.png" alt="Excluir" className="icon-trash" />
                </button>

              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ListaAtividades;
