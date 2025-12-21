import { useEffect } from 'react'
import { usePlayerStore } from './store/playerStore'
import Player from './components/Player'
import Playlist from './components/Playlist'
import songsData from './data/songs'
import './index.css'

function App() {
  const { setSongs } = usePlayerStore()

  useEffect(() => {
    setSongs(songsData)
  }, [setSongs])

  return (
    <div className="banner">
      <div className="content-banner">
        <div className="title-cont">
          <h1 className="title">Music Player</h1>
        </div>
        <div className="banner-container">
          <div className="playlist-container">
            <Playlist />
          </div>
          <Player />
        </div>
      </div>
    </div>
  )
}

export default App