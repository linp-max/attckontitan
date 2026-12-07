import { useCallback, useEffect, useState } from 'react'
import { apiRequest, getCollection, getRecordId } from '../api'

function fieldValue(record, name) {
  const value = record[name] ?? ''
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(value)
    ? value.slice(0, 10)
    : value
}

export default function CrudPage({
  endpoint,
  resource,
  title,
  description,
  fields,
  columns,
  emptyMessage,
}) {
  const [records, setRecords] = useState([])
  const [formData, setFormData] = useState({})
  const [editingId, setEditingId] = useState(null)
  const [searchInput, setSearchInput] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [loadError, setLoadError] = useState('')
  const [notice, setNotice] = useState('')
  const filteredRecords = records.filter((record) => {
    return !searchTerm || String(getRecordId(record)) === searchTerm
  })

  const loadRecords = useCallback(async () => {
    setLoading(true)
    setError('')
    setLoadError('')
    try {
      const payload = await apiRequest(endpoint)
      setRecords(getCollection(payload, resource))
    } catch (requestError) {
      setLoadError(requestError.message || 'No se pudieron cargar los registros.')
    } finally {
      setLoading(false)
    }
  }, [endpoint, resource])

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      loadRecords()
    }, 0)
    return () => window.clearTimeout(timeoutId)
  }, [loadRecords])

  function handleSearch(event) {
    event.preventDefault()
    setError('')
    setNotice('')
    const rawId = searchInput.trim()
    if (!rawId) {
      setSearchTerm('')
      return
    }

    const id = Number(rawId)
    if (!Number.isSafeInteger(id) || id < 1) {
      setSearchTerm('')
      setError('Ingresa un ID válido para buscar.')
      return
    }

    setSearchTerm(String(id))
  }

  function resetForm() {
    setFormData({})
    setEditingId(null)
  }

  function startEditing(record) {
    const recordId = getRecordId(record)
    if (recordId === null || recordId === undefined) {
      setError('No se puede editar este registro porque la respuesta no incluye su identificador.')
      return
    }

    const nextData = {}
    fields.forEach((field) => {
      nextData[field.name] = fieldValue(record, field.name)
    })
    setFormData(nextData)
    setEditingId(recordId)
    setError('')
    setNotice('')
    document.getElementById('registro-formulario')?.scrollIntoView({ behavior: 'smooth' })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setError('')
    setNotice('')

    try {
      const isEditing = editingId !== null
      const payload = Object.fromEntries(
        fields.filter((field) => field.submit !== false).map((field) => {
          const value = formData[field.name] ?? ''
          if (field.type === 'computed') return [field.name, field.calculate(formData)]
          return [field.name, field.type === 'number' && value !== '' ? Number(value) : value]
        }),
      )
      await apiRequest(
        isEditing ? `${endpoint}/${encodeURIComponent(editingId)}` : endpoint,
        {
          method: isEditing ? 'PUT' : 'POST',
          body: JSON.stringify(payload),
        },
      )
      resetForm()
      setNotice('Se guardó correctamente en la base de datos.')
      await loadRecords()
    } catch (requestError) {
      setError(requestError.message || 'No se pudo guardar el registro.')
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(record) {
    const recordName = record.nombre || record.titulo || record.name || 'este registro'
    const recordId = getRecordId(record)
    if (recordId === null || recordId === undefined) {
      setError('No se puede eliminar este registro porque la respuesta no incluye su identificador.')
      return
    }
    if (!window.confirm(`¿Eliminar ${recordName}? Esta acción no se puede deshacer.`)) return

    setError('')
    setNotice('')
    try {
      await apiRequest(`${endpoint}/${encodeURIComponent(recordId)}`, {
        method: 'DELETE',
      })
      setNotice('Registro eliminado correctamente.')
      await loadRecords()
    } catch (requestError) {
      setError(requestError.message || 'No se pudo eliminar el registro.')
    }
  }

  return (
    <section className="crud-page mx-auto max-w-7xl px-5 py-12 md:px-8">
      <div className="mb-8 border-b border-[#1e2d3a]/10 pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#9b7932]">
          Administración del catálogo
        </p>
        <h1 className="mt-2 text-3xl font-black uppercase tracking-wide text-[#1e2d3a] md:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-3xl text-[#646b70]">{description}</p>
      </div>

      {(error || loadError) && (
        <div role="alert" className="mb-6 rounded border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error || loadError}
          {loading && <span className="ml-1">Verifica que la API esté disponible en el puerto 3001.</span>}
        </div>
      )}
      {notice && (
        <p role="status" className="mb-6 rounded border border-green-300 bg-green-50 px-4 py-3 text-sm text-green-900">
          {notice}
        </p>
      )}

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.8fr)]">
        <div className="overflow-hidden rounded-3xl border border-[#1e2d3a]/[0.06] bg-white shadow-[0_16px_50px_rgba(27, 37, 45, 0.08)]">
          <div className="flex items-center justify-between border-b border-[#1e2d3a]/10 px-5 py-4">
            <h2 className="font-bold uppercase tracking-wider text-[#1e2d3a]">Registros</h2>
            <button
              type="button"
              onClick={() => {
                setSearchInput('')
                setSearchTerm('')
                loadRecords()
              }}
              disabled={loading}
              className="rounded-xl border border-[#1e2d3a]/20 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-[#1e2d3a] hover:bg-[#1e2d3a]/5 disabled:opacity-50"
            >
              {loading ? 'Cargando…' : 'Actualizar'}
            </button>
          </div>

          <form
            onSubmit={handleSearch}
            className="catalog-search flex flex-col gap-3 border-b border-[#1e2d3a]/10 bg-[#f4f1e7] px-5 py-4 sm:flex-row sm:items-end"
          >
            <div className="min-w-0 flex-1">
              <label htmlFor="buscar-registro" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#5b646b]">
                Buscar por ID
              </label>
              <input
                id="buscar-registro"
                type="number"
                min="1"
                step="1"
                aria-label="Buscar por ID"
                placeholder="ID del registro"
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                className="w-full rounded-xl border border-[#d8d1bd] bg-white px-4 py-2.5 text-sm outline-none transition focus:border-[#a6813a] focus:ring-2 focus:ring-[#a6813a]/20"
              />
            </div>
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
                  setSearchInput('')
                  setSearchTerm('')
                }}
                className="catalog-search-clear rounded-xl border border-[#c8c0ab] px-4 py-2.5 text-sm font-semibold text-[#475058] transition hover:bg-white"
              >
                Limpiar
              </button>
            )}
          </form>

          {loading ? (
            <p className="px-5 py-8 text-sm text-[#646b70]">Cargando registros…</p>
          ) : loadError ? (
            <p className="px-5 py-8 text-sm text-red-800">No se pudieron cargar los registros.</p>
          ) : records.length === 0 ? (
            <p className="px-5 py-8 text-sm text-[#646b70]">{emptyMessage}</p>
          ) : filteredRecords.length === 0 ? (
            <p className="px-5 py-8 text-sm text-[#646b70]">No se encontró ningún registro con ese ID.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-[#faf7f2] text-xs uppercase tracking-wider text-[#646b70]">
                  <tr>
                    {columns.map((column) => (
                      <th
                        key={column.label}
                        className={`px-4 py-3 font-bold${column.sticky ? ' crud-sticky-column' : ''}`}
                      >
                        {column.label}
                      </th>
                    ))}
                    <th className="px-4 py-3 text-right font-bold">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#18332e]/10">
                  {filteredRecords.map((record, index) => (
                    <tr key={getRecordId(record) ?? index}>
                      {columns.map((column) => (
                        <td
                          key={column.label}
                          className={`px-4 py-3 text-[#373e44]${column.sticky ? ' crud-sticky-column' : ''}`}
                        >
                          {column.render(record) || '—'}
                        </td>
                      ))}
                      <td className="whitespace-nowrap px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => startEditing(record)}
                          className="mr-3 font-semibold text-[#31495d] hover:underline"
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(record)}
                          className="font-semibold text-red-700 hover:underline"
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <form
          id="registro-formulario"
          onSubmit={handleSubmit}
          className="rounded-3xl border border-[#1e2d3a]/[0.06] bg-white p-6 shadow-[0_16px_50px_rgba(27, 37, 45, 0.08)]"
        >
          <h2 className="mb-5 font-bold uppercase tracking-wider text-[#1e2d3a]">
            {editingId !== null ? 'Actualizar registro' : 'Nuevo registro'}
          </h2>
          <div className="space-y-4">
            {fields.map((field) => (
              <label key={field.name} className="block text-sm font-semibold text-[#373e44]">
                {field.label}
                {field.type === 'textarea' ? (
                  <textarea
                    name={field.name}
                    required={field.required}
                    value={formData[field.name] ?? ''}
                    placeholder={field.placeholder}
                    rows={3}
                    onChange={(event) => setFormData({ ...formData, [field.name]: event.target.value })}
                    className="mt-1.5 block w-full rounded-xl border border-[#1e2d3a]/15 bg-[#faf7f2]/60 px-3 py-2 font-normal outline-none focus:border-[#9b7932] focus:ring-2 focus:ring-[#9b7932]/15"
                  />
                ) : field.type === 'select' ? (
                  <select
                    name={field.name}
                    required={field.required}
                    value={formData[field.name] ?? ''}
                    onChange={(event) => setFormData({ ...formData, [field.name]: event.target.value })}
                    className="mt-1.5 block w-full rounded-xl border border-[#1e2d3a]/15 bg-[#faf7f2]/60 px-3 py-2 font-normal outline-none focus:border-[#9b7932] focus:ring-2 focus:ring-[#9b7932]/15"
                  >
                    <option value="">Selecciona una opción</option>
                    {field.options?.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                ) : field.type === 'computed' ? (
                  <input
                    name={field.name}
                    type="number"
                    value={field.calculate(formData)}
                    readOnly
                    className="mt-1.5 block w-full rounded-xl border border-[#1e2d3a]/15 bg-[#faf7f2]/60 px-3 py-2 font-normal text-[#646b70]"
                  />
                ) : (
                  <input
                    name={field.name}
                    type={field.type || 'text'}
                    required={field.required}
                    min={field.type === 'number' ? '0' : undefined}
                    step={field.type === 'number' ? '0.01' : undefined}
                    value={formData[field.name] ?? ''}
                    placeholder={field.placeholder}
                    onChange={(event) => setFormData({ ...formData, [field.name]: event.target.value })}
                    className="mt-1.5 block w-full rounded-xl border border-[#1e2d3a]/15 bg-[#faf7f2]/60 px-3 py-2 font-normal outline-none focus:border-[#9b7932] focus:ring-2 focus:ring-[#9b7932]/15"
                  />
                )}
              </label>
            ))}
          </div>
          <div className="mt-6 flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-[#1e2d3a] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#2c4050] disabled:opacity-60"
            >
              {saving ? 'Guardando…' : editingId !== null ? 'Guardar cambios' : 'Crear registro'}
            </button>
            {editingId !== null && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl border border-[#1e2d3a]/20 px-4 py-2.5 text-sm font-bold text-[#1e2d3a] hover:bg-[#1e2d3a]/5"
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
