function PlaylistItem({ song, isActive, onClick }) {
  return (
    <div
  className={`playlist-item ${isActive ? 'active' : ''}`} 
  onClick={onClick}
  title={`${song.name} - ${song.artist}`}>
     <span className="playlist-title" title={song.name}>
  {song.name}
</span>
<span className="playlist-artist" title={song.artist}>
  {song.artist}
</span>
    </div>
  )
  
}

export default PlaylistItem