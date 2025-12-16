let currentMusic = 0;
const music = document.querySelector('#audio');
const seekBar = document.querySelector('.seek-bar');
const songName = document.querySelector('.music-name');
const artistName = document.querySelector('.artist-name');
const disk = document.querySelector('.disk');
const currentTime = document.querySelector('.current-time');
const musicDuration = document.querySelector('.song-duration');
const playBtn = document.querySelector('.play-btn');
const forwardBtn = document.querySelector('.forward-btn');
const backwardBtn = document.querySelector('.backward-btn');
const volumeSlider = document.querySelector('.volume-slider');
const playlist = document.querySelector('.playlist');


function updateVolume() {
    const value = volumeSlider.value * 100;
    music.volume = volumeSlider.value;
    volumeSlider.style.background = `
        linear-gradient(to right, rgb(2, 84, 122) ${value}%, rgba(82, 182, 228, 0.72) ${value}%)`;
}
volumeSlider.addEventListener('input', updateVolume);


function updatePlayButton() {
    if (music.paused) {
        playBtn.classList.remove('pause');
        disk.classList.remove('play');
    } else {
        playBtn.classList.add('pause');
        disk.classList.add('play');
    }
}

playBtn.addEventListener('click', () => {
    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
    updatePlayButton();
});


music.addEventListener('ended', () => {
    forwardBtn.click();
});


const setMusic = (i) => {
    const song = songs[i];
    currentMusic = i;
    music.src = song.path;
    songName.textContent = song.name;
    artistName.textContent = song.artist;
    disk.style.backgroundImage = `url('${song.cover}')`;
    seekBar.value = 0;
    currentTime.textContent = '00:00';
    setTimeout(() => {
        seekBar.max = music.duration;
        musicDuration.textContent = formatTime(music.duration);
    }, 300);
    updatePlaylistActive();
};


const formatTime = (time) => {
    let min = Math.floor(time / 60);
    let sec = Math.floor(time % 60);
    return `${min < 10 ? '0' + min : min} : ${sec < 10 ? '0' + sec : sec}`;
};


setInterval(() => {
    seekBar.value = music.currentTime;
    currentTime.textContent = formatTime(music.currentTime);
}, 500);

seekBar.addEventListener('change', () => {
    music.currentTime = seekBar.value;
});


const playMusic = () => {
    music.play();
    updatePlayButton(); 
};


forwardBtn.addEventListener('click', () => {
    currentMusic = currentMusic >= songs.length - 1 ? 0 : currentMusic + 1;
    setMusic(currentMusic);
    playMusic();
});

backwardBtn.addEventListener('click', () => {
    currentMusic = currentMusic <= 0 ? songs.length - 1 : currentMusic - 1;
    setMusic(currentMusic);
    playMusic();
});


playlist.innerHTML = '';
songs.forEach((song, index) => {
    const item = document.createElement('div');
    item.classList.add('playlist-item');
    item.innerHTML = `
        <span class="playlist-title">${song.name}</span>
        <span class="playlist-artist">${song.artist}</span>
    `;
    playlist.appendChild(item);

    item.addEventListener('click', () => {
    currentMusic = index;
    setMusic(index);
    music.play();            
    playBtn.classList.add('pause'); 
    disk.classList.add('play');     
    updatePlaylistActive();         
});
    });


function updatePlaylistActive() {
    document.querySelectorAll('.playlist-item').forEach((i, idx) => {
        i.classList.toggle('active', idx === currentMusic);
    });
}


setMusic(0);
updatePlayButton();
