import { useRef, useEffect } from 'react'
import { usePlayerStore } from '../store/playerStore'

function Player() {
  const audioRef = useRef(null)
  const seekBarRef = useRef(null)
  const volumeSliderRef = useRef(null)
  
  const {
    songs,
    currentMusic,
    isPlaying,
    currentTime,
    duration,
    volume,
    setCurrentTime,
    setDuration,
    togglePlay,
    playNext,
    playPrevious,
    setVolume,
    formatTime
  } = usePlayerStore()

  // Инициализация песен
  useEffect(() => {
    if (!songs.length) return
    // Устанавливаем длительность после загрузки метаданных
    const timer = setTimeout(() => {
      if (audioRef.current && audioRef.current.duration) {
        setDuration(audioRef.current.duration)
        if (seekBarRef.current) {
          seekBarRef.current.max = audioRef.current.duration
        }
      }
    }, 300)
    
    return () => clearTimeout(timer)
  }, [currentMusic, songs, setDuration])

  // Управление воспроизведением
  useEffect(() => {
    if (!audioRef.current || !songs[currentMusic]) return
    
    if (isPlaying) {
      audioRef.current.play().catch(console.error)
    } else {
      audioRef.current.pause()
    }
  }, [isPlaying, currentMusic])

  
  useEffect(() => {
    const interval = setInterval(() => {
      if (audioRef.current && isPlaying) {
        setCurrentTime(audioRef.current.currentTime)
        if (seekBarRef.current) {
          seekBarRef.current.value = audioRef.current.currentTime
        }
      }
    }, 500)
    
    return () => clearInterval(interval)
  }, [isPlaying, setCurrentTime])

  useEffect(() => {
    if (!audioRef.current) return
    audioRef.current.volume = volume
    
    if (volumeSliderRef.current) {
      const value = volume * 100
      volumeSliderRef.current.style.background = `
        linear-gradient(to right, cyan ${value}%, rgba(82, 182, 228, 0.32) ${value}%)`
    }
  }, [volume])

  const handleEnded = () => {
    playNext()
  }

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration)
      if (seekBarRef.current) {
        seekBarRef.current.max = audioRef.current.duration
      }
    }
  }

  const handleSeek = (e) => {
    const time = parseFloat(e.target.value)
    setCurrentTime(time)
    if (audioRef.current) {
      audioRef.current.currentTime = time
    }
  }

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value)
    setVolume(newVolume)
  }

  if (!songs.length || !songs[currentMusic]) {
    return <div className="text-white">Загрузка...</div>
  }

  const song = songs[currentMusic]

  return (
    <div className="music-player">
      
      <audio 
        ref={audioRef} 
        src={song.path} 
        onEnded={handleEnded}
        onLoadedMetadata={handleLoadedMetadata}
      />

      
      <h1 className="music-name" title={song.name}>
        {song.name}
     </h1>
        <p className="artist-name" title={song.artist}>
        {song.artist}
     </p>

     

      
      <div
        className={`disk ${isPlaying ? 'play' : ''}`}
        style={{ backgroundImage: `url(${song.cover})` }}
      />

      
      <div className="song-slider">
        <input
          ref={seekBarRef}
          type="range"
          className="seek-bar"
          value={currentTime}
          onChange={handleSeek}
          max={duration || 0}
        />
        <span className="current-time">{formatTime(currentTime)}</span>
        <span className="song-duration">{formatTime(duration)}</span>
      </div>

      
      <div className="controls">
        <button className="btn backward-btn" onClick={playPrevious}>
          <img src="/assets/img/skip-start.svg" alt="Назад" />
        </button>

        <button 
          className={`play-btn ${isPlaying ? 'pause' : ''}`} 
          onClick={togglePlay}
        >
          <span></span>
          <span></span>
        </button>

        <button className="btn forward-btn" onClick={playNext}>
          <img src="/assets/img/skip-end.svg" alt="Вперед" />
        </button>
      </div>

      
      <div className="volume-control">
        <input
          ref={volumeSliderRef}
          type="range"
          className="volume-slider"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={handleVolumeChange}
        />
      </div>
    </div>
  )
  
}

export default Player


