import CrudPage from '../components/CrudPage'

function calculateVat(formData) {
  const price = Number(formData.precio_base)
  return Number.isFinite(price) ? Number((price * 0.16).toFixed(2)) : 0
}

function calculateTotal(formData) {
  const price = Number(formData.precio_base)
  return Number.isFinite(price) ? Number((price + calculateVat(formData)).toFixed(2)) : 0
}

export default function Articulos() {
  return (
    <CrudPage
      endpoint="/publicaciones"
      resource="publicaciones"
      title="Publicaciones"
      description="Administra mangas, novelas y enciclopedias. La editorial se guarda como texto independiente y el IVA se calcula automáticamente al 16%."
      emptyMessage="No hay publicaciones registradas todavía."
      fields={[
        { name: 'titulo', label: 'Título', required: true, placeholder: 'Ej. Ataque a los Titanes, volumen 1' },
        { name: 'editorial', label: 'Editorial', required: true, placeholder: 'Ej. Kodansha Comics' },
        { name: 'precio_base', label: 'Precio base', type: 'number', required: true, placeholder: '0.00' },
        { name: 'iva', label: 'IVA (16%)', type: 'computed', calculate: calculateVat },
        { name: 'precio_total', label: 'Precio total con IVA', type: 'computed', calculate: calculateTotal, submit: false },
        { name: 'fecha_publicacion', label: 'Fecha de publicación', type: 'date', required: true },
      ]}
      columns={[
        { label: 'ID', sticky: true, render: (record) => record.idpublicacion },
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
        { label: 'Editorial', render: (record) => record.editorial },
        {
          label: 'Fecha',
          render: (record) => record.fecha_publicacion ? String(record.fecha_publicacion).slice(0, 10) : '',
        },
      ]}
    />
  )
}