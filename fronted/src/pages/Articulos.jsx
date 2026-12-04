import { useEffect, useState } from 'react'
import CrudPage from '../components/CrudPage'
import { apiRequest, getCollection } from '../api'

function calculateVat(formData) {
  const price = Number(formData.precio_base)
  return Number.isFinite(price) ? Number((price * 0.16).toFixed(2)) : 0
}

function calculateTotal(formData) {
  const price = Number(formData.precio_base)
  return Number.isFinite(price) ? Number((price + calculateVat(formData)).toFixed(2)) : 0
}

export default function Articulos() {
  const [manufacturers, setManufacturers] = useState([])
  const [manufacturerError, setManufacturerError] = useState('')

  useEffect(() => {
    let active = true
    apiRequest('/editoriales')
      .then((payload) => {
        if (active) setManufacturers(getCollection(payload, 'editoriales'))
      })
      .catch((error) => {
        if (active) setManufacturerError(error.message || 'No se pudieron cargar las editoriales.')
      })

    return () => {
      active = false
    }
  }, [])

  const manufacturerById = new Map(
    manufacturers.map((manufacturer) => [String(manufacturer.ideditorial), manufacturer.nombre]),
  )

  return (
    <>
      {manufacturerError && (
        <p role="alert" className="mx-auto mt-8 max-w-7xl px-5 text-sm text-red-800 md:px-8">
          No se pudo cargar la lista de editoriales: {manufacturerError}
        </p>
      )}
      <CrudPage
        endpoint="/publicaciones"
        resource="publicaciones"
        title="Publicaciones"
        description="Administra mangas, novelas y enciclopedias, vinculándolos con la editorial correspondiente. El IVA se calcula automáticamente al 16%."
        emptyMessage="No hay publicaciones registradas todavía."
        fields={[
          { name: 'titulo', label: 'Título', required: true, placeholder: 'Ej. Ataque a los Titanes, volumen 1' },
          { name: 'precio_base', label: 'Precio base', type: 'number', required: true, placeholder: '0.00' },
          { name: 'iva', label: 'IVA (16%)', type: 'computed', calculate: calculateVat },
          { name: 'precio_total', label: 'Precio total con IVA', type: 'computed', calculate: calculateTotal, submit: false },
          { name: 'fecha_publicacion', label: 'Fecha de publicación', type: 'date', required: true },
          {
            name: 'ideditorial',
            label: 'Editorial',
            type: 'select',
            required: true,
            options: manufacturers.map((manufacturer) => ({
              value: manufacturer.ideditorial,
              label: manufacturer.nombre || `Editorial ${manufacturer.ideditorial}`,
            })),
          },
        ]}
        columns={[
          { label: 'Título', render: (record) => record.titulo },
          { label: 'Precio base', render: (record) => record.precio_base == null ? '' : `$${Number(record.precio_base).toFixed(2)}` },
          {
            label: 'IVA (16%)',
            render: (record) => {
              const vat = record.iva ?? calculateVat({ precio_base: record.precio_base })
              return `$${Number(vat).toFixed(2)}`
            },
          },
          {
            label: 'Total con IVA',
            render: (record) => {
              const total = Number(record.precio_base) + Number(record.iva ?? calculateVat({ precio_base: record.precio_base }))
              return Number.isFinite(total) ? `$${total.toFixed(2)}` : ''
            },
          },
          {
            label: 'Editorial',
            render: (record) => {
              const editorialId = record.ideditorial
              return manufacturerById.get(String(editorialId)) || record.editorial
            },
          },
          {
            label: 'Fecha',
            render: (record) => record.fecha_publicacion ? String(record.fecha_publicacion).slice(0, 10) : '',
          },
        ]}
      />
    </>
  )
}