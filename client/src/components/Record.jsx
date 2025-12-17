import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function Record() {
  const [form, setForm] = useState({
    name: "",
    position: "",
    level: "",
  });

  const [isNew, setIsNew] = useState(true);
  const params = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchData() {
      if (!params.id) return;

      setIsNew(false);

      const response = await fetch(
        `http://localhost:5000/record/${params.id}`
      );

      if (!response.ok) {
        console.error("Erro ao buscar registro");
        return;
      }

      const record = await response.json();
      setForm(record);
    }

    fetchData();
  }, [params.id]);

  function updateForm(value) {
    setForm((prev) => ({ ...prev, ...value }));
  }

  async function onSubmit(e) {
    e.preventDefault();

    try {
      const response = await fetch(
        isNew
          ? "http://localhost:5000/record/add"
          : `http://localhost:5000/record/update/${params.id}`,
        {
          method: isNew ? "POST" : "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      if (!response.ok) {
        throw new Error("Erro ao salvar registro");
      }

      navigate("/");
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <>
      <h3 className="text-lg font-semibold p-4">
        Create / Update Activity Record
      </h3>

      <form onSubmit={onSubmit} className="border rounded-lg p-4">
        {/* NAME */}
        <div className="mb-4">
          <label className="block text-sm font-medium">Name</label>
          <input
            type="text"
            className="mt-1 block w-full border rounded p-2"
            value={form.name}
            onChange={(e) => updateForm({ name: e.target.value })}
          />
        </div>

        {/* POSITION */}
        <div className="mb-4">
          <label className="block text-sm font-medium">Position</label>
          <input
            type="text"
            className="mt-1 block w-full border rounded p-2"
            value={form.position}
            onChange={(e) => updateForm({ position: e.target.value })}
          />
        </div>

        {/* LEVEL */}
        <fieldset className="mb-4">
          <legend className="text-sm font-medium">Level</legend>

          {["Intern", "Junior", "Senior"].map((level) => (
            <label key={level} className="mr-4">
              <input
                type="radio"
                value={level}
                checked={form.level === level}
                onChange={(e) => updateForm({ level: e.target.value })}
              />{" "}
              {level}
            </label>
          ))}
        </fieldset>

        <input
          type="submit"
          value="Save Activity Record"
          className="bg-indigo-600 text-white px-4 py-2 rounded cursor-pointer"
        />
      </form>
    </>
  );
}
