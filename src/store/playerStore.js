import { create } from 'zustand'

export const usePlayerStore = create((set, get) => ({
  
  currentMusic: 0,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 0.5,
  songs: [],
  
  
  setSongs: (songs) => set({ songs }),
  
  setCurrentMusic: (index) => set((state) => ({ 
  currentMusic: index,
  currentTime: 0,
  
  isPlaying: state.isPlaying 
})),
  
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
  
  setCurrentTime: (time) => set({ currentTime: time }),
  
  setDuration: (duration) => set({ duration }),
  
  setVolume: (volume) => set({ volume }),
  
 
  playNext: () => {
    const { songs, currentMusic } = get()
    const nextIndex = currentMusic >= songs.length - 1 ? 0 : currentMusic + 1
    set({ 
      currentMusic: nextIndex,
      currentTime: 0,
      isPlaying: true
    })
  },
  
  playPrevious: () => {
    const { songs, currentMusic } = get()
    const prevIndex = currentMusic <= 0 ? songs.length - 1 : currentMusic - 1
    set({ 
      currentMusic: prevIndex,
      currentTime: 0,
      isPlaying: true
    })
  },
  
  
 
  formatTime: (time) => {
    if (!time) return '00 : 00'
    let min = Math.floor(time / 60)
    let sec = Math.floor(time % 60)
    return `${min < 10 ? '0' + min : min} : ${sec < 10 ? '0' + sec : sec}`
  },

  setCurrentMusicAndPlay: (index) => {
  set({ 
    currentMusic: index,
    currentTime: 0,
    isPlaying: true 
  })
},
  
}))