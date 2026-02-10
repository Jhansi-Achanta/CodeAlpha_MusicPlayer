const songs = [
    {
        title: "aata kavala",
        artist: "Sukhvinder singh",
        src: "songs/song1.mp3"
    },
    {
        title: "Ammadu lets do ",
        artist: "DSP",
        src: "songs/song2.mp3"
    },
    {
        title: "jai shimbo",
        artist: "tippu",
        src: "songs/song5.mp3"
    },
    {
        title: "ammaye sannaga",
        artist: "udit narayan",
        src: "songs/song6.mp3"
    },
    {
        title: "sye andreu",
        artist: "shreya ghoshal",
        src: "songs/song7.mp3"
    },
    {
        title: "cheliya cheliya",
        artist: "jeans srinivas",
        src: "songs/song8.mp3"
    },
    {
        title: "ippatikinka ",
        artist: "muralidhar",
        src: "songs/song9.mp3"
    },
    {
        title: "pilla",
        artist: "vaddepalli srinivas",
        src: "songs/song10.mp3"
    },
    {
        title: "Na b C centrealu",
        artist: "Nakash Aziz",
        src: "songs/song11.mp3"
    },
    {
        title: "song12",
        artist: "Unknown Artist",
        src: "songs/song12.mp3"
    },
    {
        title: "song13",
        artist: "Unknown Artist",
        src: "songs/song13.mp3"
    },
    {
        title: "song14",
        artist: "Unknown Artist",
        src: "songs/song14.mp3"
    },
    {
        title: "song15",
        artist: "Unknown Artist",
        src: "songs/song15.mp3"
    },
    {
        title: "song16",
        artist: "Unknown Artist",
        src: "songs/song16.mp3"
    },
    {
        title: "song17",
        artist: "Unknown Artist",
        src: "songs/song17.mp3"
    },
    {
        title: "song18",
        artist: "Unknown Artist",
        src: "songs/song18.mp3"
    },
    {
        title: "song19",
        artist: "Unknown Artist",
        src: "songs/song19.mp3"
    },
    {
        title: "song20",
        artist: "Unknown Artist",
        src: "songs/song20.mp3"
    },
    {
        title: "song21",
        artist: "Unknown Artist",
        src: "songs/song21.mp3"
    },
    {
        title: "song22",
        artist: "Unknown Artist",
        src: "songs/song22.mp3"
    },
    {
        title: "song23",
        artist: "Unknown Artist",
        src: "songs/song23.mp3"
    },
    {
        title: "song24",
        artist: "Unknown Artist",
        src: "songs/song24.mp3"
    },
    {
        title: "song25",
        artist: "Unknown Artist",
        src: "songs/song25.mp3"
    },
     {
        title: "song25",
        artist: "Unknown Artist",
        src: "songs/song25.mp3"
    },
];
let currentIndex = 0;

// Get elements
const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const songSelect = document.getElementById("songSelect");

// Load first song on page load
loadSong(currentIndex);

// Load song function
function loadSong(index) {
    title.textContent = songs[index].title;
    artist.textContent = songs[index].artist;
    audio.src = songs[index].src;
    songSelect.value = index; // keep dropdown synced
}

// Play or Pause
function playPause() {
    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
}

// Next song
function nextSong() {
    currentIndex = (currentIndex + 1) % songs.length;
    loadSong(currentIndex);
    audio.play();
}

// Previous song
function prevSong() {
    currentIndex = (currentIndex - 1 + songs.length) % songs.length;
    loadSong(currentIndex);
    audio.play();
}

// Select song from dropdown
function selectSong(index) {
    currentIndex = index;
    loadSong(currentIndex);
    audio.play();
}

// Update progress bar
audio.addEventListener("timeupdate", () => {
    if (!isNaN(audio.duration)) {
        progress.value = (audio.currentTime / audio.duration) * 100;
    }
});

// Seek song
progress.addEventListener("input", () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});

// Volume control
function setVolume(value) {
    audio.volume = value;
}