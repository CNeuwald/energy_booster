import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

/* Linha da tabela */
const Record = ({ record, deleteRecord }) => (
  <tr className="border-b transition-colors hover:bg-muted/50">
    <td className="px-4 align-middle">
      {record.name}
    </td>

    <td className="px-4 align-middle">
      {record.position}
    </td>

    <td className="px-4 align-middle">
      {record.level}
    </td>

    <td className="px-4 align-middle">
      <div className="flex gap-2">
        <Link
          to={`/edit/${record._id}`}
          className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium border border-input bg-background hover:bg-slate-100 h-9 rounded-md px-3"
        >
          Edit
        </Link>

        <button
          type="button"
          onClick={() => deleteRecord(record._id)}
          className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium border border-red-500 text-red-600 hover:bg-red-50 h-9 rounded-md px-3"
        >
          Delete
        </button>
      </div>
    </td>
  </tr>
);

export default function RecordList() {
  const [records, setRecords] = useState([]);

  /* Buscar registros */
  useEffect(() => {
    async function getRecords() {
      try {
        const response = await fetch("http://localhost:5000/record/");
        if (!response.ok) throw new Error("Failed to fetch records");
        const data = await response.json();
        setRecords(data);
      } catch (error) {
        console.error(error);
      }
    }

    getRecords();
  }, []);

  /* Deletar registro */
  async function deleteRecord(id) {
    await fetch(`http://localhost:5000/record/${id}`, {
      method: "DELETE",
    });

    setRecords((prev) => prev.filter((record) => record._id !== id));
  }

  return (
    <>
      <h3 className="text-lg font-semibold p-4">Activity Records</h3>

      <div className="border rounded-lg overflow-hidden">
        <div className="relative w-full overflow-auto">
          <table className="w-full caption-bottom text-sm">
            <thead className="[&_tr]:border-b">
              <tr className="border-b">
                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                  Name
                </th>
                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                  Position
                </th>
                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                  Level
                </th>
                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="[&_tr:last-child]:border-0">
              {records.map((record) => (
                <Record
                  key={record._id}
                  record={record}
                  deleteRecord={deleteRecord}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
