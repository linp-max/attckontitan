import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const locations = [
  {
    id: 'hita',
    name: 'Hita',
    place: 'Hita, Oita, Japón',
    coordinates: [33.3213, 130.9407],
    description: 'Ciudad natal de Hajime Isayama, creador de Attack on Titan.',
  },
  {
    id: 'oyama',
    name: 'Presa Oyama',
    place: 'Presa Oyama, Hita, Japón',
    coordinates: [33.32, 130.924],
    description: 'Lugar conmemorativo relacionado con Attack on Titan.',
  },
  {
    id: 'aso',
    name: 'Caldera de Aso',
    place: 'Caldera de Aso, Kumamoto, Japón',
    coordinates: [32.884, 131.104],
    description: 'Paisaje relacionado con las inspiraciones geográficas de la obra.',
  },
]

export default function OriginMap({ compact = false }) {
  const mapElementRef = useRef(null)
  const mapRef = useRef(null)
  const markersRef = useRef({})
  const [selectedId, setSelectedId] = useState(locations[0].id)

  useEffect(() => {
    if (!mapElementRef.current || mapRef.current) return

    const map = L.map(mapElementRef.current, {
      center: [33.1, 131.02],
      zoom: 9,
      zoomControl: false,
      attributionControl: true,
      scrollWheelZoom: true,
    })
    mapRef.current = map

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map)

    L.control.zoom({ position: 'topright' }).addTo(map)

    locations.forEach((location) => {
      const icon = L.divIcon({
        className: 'origin-marker',
        html: '<span></span>',
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      })

      const marker = L.marker(location.coordinates, {
        icon,
        title: location.name,
        alt: location.name,
      }).addTo(map)

      marker.bindTooltip(location.name, {
        permanent: true,
        direction: 'top',
        offset: [0, -18],
        opacity: 1,
        className: 'origin-marker-label',
      })

      marker.on('click', () => setSelectedId(location.id))
      markersRef.current[location.id] = marker
    })

    L.polyline(locations.map((location) => location.coordinates), {
      color: '#A94F61',
      weight: 2,
      opacity: 0.9,
      dashArray: '5 9',
      lineCap: 'round',
    }).addTo(map)

    map.fitBounds(L.latLngBounds(locations.map((location) => location.coordinates)), {
      padding: [70, 70],
      maxZoom: 9,
    })

    const resizeObserver = new ResizeObserver(() => map.invalidateSize())
    resizeObserver.observe(mapElementRef.current)

    return () => {
      resizeObserver.disconnect()
      map.remove()
      mapRef.current = null
    }
  }, [])

  function selectLocation(location) {
    setSelectedId(location.id)
    mapRef.current?.flyTo(location.coordinates, 11, { duration: 0.8 })
  }

  function showAllLocations() {
    mapRef.current?.fitBounds(L.latLngBounds(locations.map((location) => location.coordinates)), {
      padding: [70, 70],
      maxZoom: 9,
    })
  }

  const selected = locations.find((location) => location.id === selectedId) ?? locations[0]

  return (
    <section id="origen-geografico" className={`origin-map-section${compact ? ' origin-map-compact' : ''}`} aria-labelledby="origin-map-title">
      <div className="origin-editorial-heading">
        <div>
          <span className="origin-kicker">JAPÓN · GEOGRAFÍA DE LA OBRA</span>
          <h2 id="origin-map-title">{compact ? 'Mapa de origen' : <>The Origin of <em>Attack on Titan</em></>}</h2>
        </div>
        <button type="button" className="origin-reset" onClick={showAllLocations}>
          Ver ruta completa <span aria-hidden="true">↗</span>
        </button>
      </div>

      <div className="origin-editorial-map">
        <div ref={mapElementRef} className="origin-map-canvas" aria-label="Mapa interactivo de las ubicaciones relacionadas con Attack on Titan" />

        <aside className="origin-detail-card" aria-live="polite">
          <span className="origin-detail-number">
            0{locations.findIndex((location) => location.id === selected.id) + 1}
          </span>
          <span className="origin-detail-kicker">UBICACIÓN</span>
          <h3>{selected.name}</h3>
          <p>{selected.description}</p>
          <div className="origin-detail-location">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <div>
              <strong>{selected.place}</strong>
              <small>{selected.coordinates[0].toFixed(4)}, {selected.coordinates[1].toFixed(4)}</small>
            </div>
          </div>
        </aside>

        <nav className="origin-location-tabs" aria-label="Seleccionar ubicación">
          {locations.map((location, index) => (
            <button
              type="button"
              key={location.id}
              className={location.id === selected.id ? 'active' : ''}
              onClick={() => selectLocation(location)}
            >
              <span>0{index + 1}</span>
              <strong>{location.name}</strong>
            </button>
          ))}
        </nav>
      </div>
    </section>
  )
}
