import { useEffect, useRef, useState } from 'react'
import { publicAsset } from '../utils/publicAsset'

const tracks = [
  {
    id: 'akuma-no-ko',
    title: 'Akuma no Ko',
    artist: 'Higuchi Ai · Anime Special Ver.',
    src: publicAsset('music/ヒグチアイ _ 悪魔の子 (アニメスペシャルVer.) _ Ai Higuchi “Akuma no Ko” Anime Special Ver..mp3'),
    cover: publicAsset('imagenes/titan.jpg'),
  },
  {
    id: 'bauklotze',
    title: 'Bauklötze',
    artist: 'Hange’s Eternal Wings · OST',
    src: publicAsset('music/MAD_AMV Hanges Eternal Wings _ Attack on Titan - The Final Season Part 3 - OST Bauklötze.mp3'),
    cover: publicAsset('imagenes/titan.jpg'),
  },
  {
    id: 'sasageyo',
    title: 'Shinzou wo Sasageyo',
    artist: 'Linked Horizon · Opening 3',
    src: publicAsset('music/Shingeki no Kyojin (Shinzou wo Sasageyo opening) HD.mp3'),
    cover: publicAsset('imagenes/legion.jpg'),
  },
  {
    id: 'la-la-la-attack-on-dina',
    title: 'La la la (Attack On Dina)',
    artist: 'Attack on Titan · Temporada 2',
    src: publicAsset('music/Attack On Titan Season 2 Ep 12 Song La la la (Attack On Dina).mp3'),
    cover: publicAsset('imagenes/titan.jpg'),
  },
]

export default function MusicPlayer() {
  const audioRef = useRef(null)
  const activeTrackRef = useRef(null)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [playingTrack, setPlayingTrack] = useState(null)
  const [error, setError] = useState('')
  const [progress, setProgress] = useState(0)
  const selectedTrack = tracks[selectedIndex]

  useEffect(() => {
    const audio = audioRef.current
    return () => {
      if (audio) audio.pause()
    }
  }, [])

  async function playTrack(index) {
    const audio = audioRef.current
    const track = tracks[index]
    if (!audio || !track) return

    setSelectedIndex(index)
    setError('')
    setProgress(0)
    activeTrackRef.current = track.id
    audio.src = track.src
    audio.load()

    try {
      await audio.play()
      setPlayingTrack(track.id)
    } catch {
      if (activeTrackRef.current !== track.id) return
      activeTrackRef.current = null
      setPlayingTrack(null)
      setProgress(0)
      setError(`No se pudo reproducir “${track.title}”. Comprueba que el archivo esté disponible.`)
    }
  }

  async function togglePlayback() {
    const audio = audioRef.current
    if (!audio) return

    if (playingTrack === selectedTrack.id) {
      audio.pause()
      setPlayingTrack(null)
      return
    }

    if (activeTrackRef.current === selectedTrack.id && audio.src) {
      setError('')
      try {
        await audio.play()
        setPlayingTrack(selectedTrack.id)
      } catch {
        setPlayingTrack(null)
        setError(`No se pudo reproducir “${selectedTrack.title}”. Comprueba que el archivo esté disponible.`)
      }
      return
    }

    await playTrack(selectedIndex)
  }

  function selectTrack(event) {
    const nextIndex = Number(event.currentTarget.value)
    if (!Number.isInteger(nextIndex) || !tracks[nextIndex]) return

    const audio = audioRef.current
    if (!audio) return

    const resumePlayback = !audio.paused
    activeTrackRef.current = null
    audio.pause()
    setPlayingTrack(null)
    setSelectedIndex(nextIndex)
    setProgress(0)
    setError('')
    if (resumePlayback) void playTrack(nextIndex)
  }

  function changeTrack(offset) {
    const nextIndex = (selectedIndex + offset + tracks.length) % tracks.length
    void playTrack(nextIndex)
  }

  function playNextTrack() {
    changeTrack(1)
  }

  return (
    <aside className="music-panel glass-card" aria-labelledby="music-panel-title">
      <div className="music-panel-heading">
        <h2 id="music-panel-title">Música de Attack on Titan</h2>
      </div>
      <div className="music-current-track">
        <img className="music-cover" src={selectedTrack.cover} alt="" />
        <div className="music-track-copy">
          <strong title={selectedTrack.title}>{selectedTrack.title}</strong>
          <span title={selectedTrack.artist}>{selectedTrack.artist}</span>
        </div>
      </div>
      <label className="music-track-select">
        <span className="sr-only">Seleccionar canción</span>
        <select value={selectedIndex} onChange={selectTrack}>
          {tracks.map((track, index) => (
            <option value={index} key={track.id}>{track.title}</option>
          ))}
        </select>
      </label>
      <div className="music-controls">
        <button type="button" className="music-skip" onClick={() => changeTrack(-1)} aria-label="Canción anterior">‹‹</button>
        <button
          type="button"
          className="music-toggle"
          onClick={togglePlayback}
          aria-label={`${playingTrack === selectedTrack.id ? 'Pausar' : 'Reproducir'} ${selectedTrack.title}`}
          aria-pressed={playingTrack === selectedTrack.id}
        >
          <span aria-hidden="true">{playingTrack === selectedTrack.id ? '❚❚' : '▶'}</span>
        </button>
        <button type="button" className="music-skip" onClick={() => changeTrack(1)} aria-label="Canción siguiente">››</button>
      </div>
      <div
        className="music-progress"
        role="progressbar"
        aria-label="Progreso de la canción"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
      >
        <span style={{ width: `${progress}%` }} />
      </div>
      {error && <p className="music-error" role="alert">{error}</p>}
      <audio
        ref={audioRef}
        preload="none"
        onTimeUpdate={(event) => {
          const audio = event.currentTarget
          setProgress(audio.duration ? (audio.currentTime / audio.duration) * 100 : 0)
        }}
        onEnded={playNextTrack}
        onError={() => {
          const failedTrack = tracks.find((track) => track.id === activeTrackRef.current)
          if (!failedTrack) return
          activeTrackRef.current = null
          setPlayingTrack(null)
          setProgress(0)
          setError(`No se pudo cargar “${failedTrack.title}”. Comprueba que el archivo esté disponible.`)
        }}
      />
    </aside>
  )
}
