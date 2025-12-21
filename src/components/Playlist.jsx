import PlaylistItem from './PlaylistItem'
import { usePlayerStore } from '../store/playerStore'

function Playlist() {
  const { songs, currentMusic, setCurrentMusicAndPlay } = usePlayerStore()

  if (!songs.length) {
    return <div className="text-white p-4">Загрузка плейлиста...</div>
  }

  return (
    <div className="playlist">
      {songs.map((song, index) => (
        <PlaylistItem
          key={index}
          song={song}
          isActive={index === currentMusic}
          onClick={() => {
            setCurrentMusicAndPlay(index)
          }}
        />
      ))}
    </div>
  )
}

export default Playlist