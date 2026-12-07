import { useEffect, useState } from "react";
import { apiRequest } from "../api";

const EDITORIAL_ENDPOINT = "/editoriales";

export default function Fabricantes() {
  const [editoriales, setEditoriales] = useState([]);
  const [nombre, setNombre] = useState("");
  const [pais, setPais] = useState("");
  const [fechaFundacion, setFechaFundacion] = useState("");
  const [editId, setEditId] = useState(null);
  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [searchMessage, setSearchMessage] = useState("");
  const [notice, setNotice] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const filteredEditoriales = editoriales.filter((editorial) =>
    !searchTerm || String(editorial.ideditorial) === searchTerm
  );

  const cargarEditoriales = async () => {
    try {
      const data = await apiRequest(EDITORIAL_ENDPOINT);
      setEditoriales(Array.isArray(data) ? data : []);
    } catch (error) {
      setErrorMessage(error.message || "No se pudieron cargar las editoriales.");
    }
  };

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      cargarEditoriales();
    }, 0);
    return () => window.clearTimeout(timeoutId);
  }, []);

  const limpiarFormulario = () => {
    setNombre("");
    setPais("");
    setFechaFundacion("");
    setEditId(null);
    setSearchMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setNotice("");
    setErrorMessage("");
    const datos = { nombre, pais, fecha_fundacion: fechaFundacion };

    try {
      if (editId !== null) {
        await apiRequest(`${EDITORIAL_ENDPOINT}/${editId}`, {
          method: "PUT",
          body: JSON.stringify(datos),
        });
      } else {
        await apiRequest(EDITORIAL_ENDPOINT, {
          method: "POST",
          body: JSON.stringify(datos),
        });
      }
      limpiarFormulario();
      setNotice("Se guardó correctamente en la base de datos.");
      await cargarEditoriales();
    } catch (error) {
      setErrorMessage(error.message || "No se pudo guardar la editorial.");
    } finally {
      setSaving(false);
    }
  };

  const handleEditar = (item) => {
    setEditId(item.ideditorial);
    setNombre(item.nombre);
    setPais(item.pais);
    setFechaFundacion(item.fecha_fundacion ? item.fecha_fundacion.split("T")[0] : "");
    setSearchMessage("");
    document.getElementById("editorial-formulario")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleEliminar = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar esta editorial?")) return;
    setNotice("");
    setErrorMessage("");
    setDeletingId(id);
    try {
      await apiRequest(`${EDITORIAL_ENDPOINT}/${id}`, { method: "DELETE" });
      setNotice("Editorial eliminada correctamente.");
      await cargarEditoriales();
    } catch (error) {
      setErrorMessage(error.message || "No se pudo eliminar la editorial.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleBuscar = (event) => {
    event.preventDefault();
    setSearchMessage("");
    const rawId = searchInput.trim();
    if (!rawId) {
      setSearchTerm("");
      setSearchMessage("");
      return;
    }

    const id = Number(rawId);
    if (!Number.isSafeInteger(id) || id < 1) {
      setSearchTerm("");
      setSearchMessage("Ingresa un ID válido para buscar.");
      return;
    }

    const normalizedId = String(id);
    setSearchTerm(normalizedId);
  };

  return (
    <div className="crud-page crud-page-legacy max-w-5xl mx-auto space-y-8">
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#E5DEC9]">
        <h2 className="text-2xl font-serif font-bold text-[#1b2730] mb-2">
          {editId ? "Actualizar Editorial" : "Registrar Nueva Editorial"}
        </h2>
        <p className="text-sm text-[#6B7280] mb-6">
          Administra las casas editoriales que publican mangas y guías de Attack on Titan.
        </p>
        {notice && (
          <p role="status" className="mb-4 rounded border border-green-300 bg-green-50 px-4 py-3 text-sm text-green-900">
            {notice}
          </p>
        )}
        {errorMessage && (
          <p role="alert" className="mb-4 rounded border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
            {errorMessage}
          </p>
        )}

        <form id="editorial-formulario" onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-[#4A5568] mb-1">Nombre</label>
            <input
              type="text"
              required
              placeholder="Ej. Kodansha Comics"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="w-full rounded-xl border border-[#D4CBB3] px-4 py-2.5 text-sm focus:outline-none focus:border-[#1b2730]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-[#4A5568] mb-1">País</label>
            <input
              type="text"
              required
              placeholder="Ej. Japón"
              value={pais}
              onChange={(e) => setPais(e.target.value)}
              className="w-full rounded-xl border border-[#D4CBB3] px-4 py-2.5 text-sm focus:outline-none focus:border-[#1b2730]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-[#4A5568] mb-1">Fecha de Fundación</label>
            <input
              type="date"
              required
              value={fechaFundacion}
              onChange={(e) => setFechaFundacion(e.target.value)}
              className="w-full rounded-xl border border-[#D4CBB3] px-4 py-2.5 text-sm focus:outline-none focus:border-[#1b2730]"
            />
          </div>

          <div className="md:col-span-3 flex gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="bg-[#1b2730] text-[#FAF7F2] px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2c3d4a] transition cursor-pointer disabled:opacity-60"
            >
              {saving ? "Guardando…" : editId ? "Actualizar Editorial" : "Guardar Editorial"}
            </button>
            {editId && (
              <button
                type="button"
                onClick={limpiarFormulario}
                className="bg-gray-200 text-gray-800 px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-300 transition cursor-pointer"
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#E5DEC9] overflow-x-auto">
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h3 className="text-xl font-serif font-bold text-[#1b2730]">Listado de Editoriales</h3>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <form onSubmit={handleBuscar} className="catalog-search flex flex-col gap-2 rounded-2xl border border-[#e5dec9] bg-[#f7f4eb] p-3 sm:flex-row sm:items-center">
              <label htmlFor="buscar-editorial" className="sr-only">Buscar editorial por ID</label>
              <input
                id="buscar-editorial"
                type="number"
                min="1"
                step="1"
                placeholder="ID de editorial"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="min-w-0 rounded-xl border border-[#d4cbb3] bg-white px-4 py-2.5 text-sm outline-none transition focus:border-[#a6813a] focus:ring-2 focus:ring-[#a6813a]/20 sm:w-64"
              />
              <button
                type="submit"
                className="catalog-search-button rounded-xl bg-[#a6813a] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#8e6e31]"
              >
                Buscar
              </button>
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput("")
                    setSearchTerm("")
                  }}
                  className="catalog-search-clear rounded-xl border border-[#c8c0ab] px-4 py-2.5 text-sm font-semibold text-[#475058] transition hover:bg-white"
                >
                  Limpiar
                </button>
              )}
            </form>
            <button
              type="button"
              onClick={() => {
                setSearchInput("")
                setSearchTerm("")
                setSearchMessage("")
                cargarEditoriales()
              }}
              className="rounded-xl border border-[#1e2d3a]/20 px-4 py-2.5 text-sm font-bold uppercase tracking-wide text-[#1e2d3a] transition hover:bg-[#1e2d3a]/5"
            >
              Actualizar
            </button>
          </div>
        </div>
        {searchMessage && <p role="status" className="mb-4 text-sm text-[#475058]">{searchMessage}</p>}
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b-2 border-[#E5DEC9] text-[#1b2730]">
              <th className="py-3 px-4">ID</th>
              <th className="py-3 px-4">Nombre</th>
              <th className="py-3 px-4">País</th>
              <th className="py-3 px-4">Fundación</th>
              <th className="py-3 px-4 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredEditoriales.map((ed) => (
              <tr key={ed.ideditorial} className="border-b border-[#F0EBE1] hover:bg-[#FAF7F2]">
                <td className="py-3 px-4 font-semibold">{ed.ideditorial}</td>
                <td className="py-3 px-4">{ed.nombre}</td>
                <td className="py-3 px-4">{ed.pais}</td>
                <td className="py-3 px-4">{ed.fecha_fundacion ? ed.fecha_fundacion.split("T")[0] : ""}</td>
                <td className="py-3 px-4 text-right space-x-2">
                  <button
                    type="button"
                    onClick={() => handleEditar(ed)}
                    className="bg-amber-100 text-amber-900 px-3 py-1 rounded-lg text-xs font-semibold hover:bg-amber-200 cursor-pointer"
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    onClick={() => handleEliminar(ed.ideditorial)}
                    disabled={deletingId === ed.ideditorial}
                    className="bg-red-100 text-red-800 px-3 py-1 rounded-lg text-xs font-semibold hover:bg-red-200 cursor-pointer disabled:opacity-60"
                  >
                    {deletingId === ed.ideditorial ? "Eliminando…" : "Eliminar"}
                  </button>
                </td>
              </tr>
            ))}
            {filteredEditoriales.length === 0 && (
              <tr>
                <td colSpan={5} className="py-6 px-4 text-center text-sm text-[#6B7280]">
                  {editoriales.length === 0
                    ? "No hay editoriales registradas."
                    : `No se encontró ninguna editorial con ID ${searchTerm}.`}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
