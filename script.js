let songs = [
  {
    title: "Super Bass",
    artist: "Nicki Minaj",
    file: "music/nicki1.mp3",
    cover: "images/nicki1.jpg",
    lyrics: "Lyrics for Super Bass..."
  },
  {
    title: "Say So",
    artist: "Doja Cat",
    file: "music/doja1.mp3",
    cover: "images/doja1.jpg",
    lyrics: "Lyrics for Say So..."
  },
  {
    title: "HUMBLE",
    artist: "Kendrick Lamar",
    file: "music/kendrick1.mp3",
    cover: "images/kendrick1.jpg",
    lyrics: "Lyrics for HUMBLE..."
  }
];

const artistsList = ["Nicki Minaj", "Doja Cat", "Kendrick Lamar"];

const playlist = document.getElementById("playlist");
const audio = document.getElementById("audio");
const songTitle = document.getElementById("song-title");
const lyricsBox = document.getElementById("lyrics");
const coverImg = document.getElementById("cover");
const searchInput = document.getElementById("search");
const artistsDiv = document.getElementById("artists");

function loadSongs(list = songs) {
  playlist.innerHTML = "";
  list.forEach((song, index) => {
    const li = document.createElement("li");
    li.innerHTML = `🎶 ${song.title} <br><small>${song.artist}</small>`;
    li.onclick = () => playSong(index);
    playlist.appendChild(li);
  });
}

function playSong(index) {
  const song = songs[index];
  audio.src = song.file;
  songTitle.textContent = `${song.title} – ${song.artist}`;
  lyricsBox.textContent = song.lyrics;
  coverImg.src = song.cover;
  coverImg.classList.add("playing");
  audio.play();
  setTimeout(() => coverImg.classList.remove("playing"), 2000);
}

function filterSongs() {
  const query = searchInput.value.toLowerCase();
  const filtered = songs.filter(s => s.title.toLowerCase().includes(query) || s.artist.toLowerCase().includes(query));
  loadSongs(filtered);
}

function loadArtists() {
  artistsDiv.innerHTML = "";
  artistsList.forEach(artist => {
    const btn = document.createElement("button");
    btn.textContent = artist;
    btn.onclick = () => showArtistSongs(artist);
    artistsDiv.appendChild(btn);
  });
}

function showArtistSongs(artist) {
  const artistSongs = songs.filter(s => s.artist === artist);
  loadSongs(artistSongs);
}

loadSongs();
loadArtists();

/* Artist Carousel Logic */
let currentSlide = 0;

const track = document.querySelector(".carousel-track");
const artistName = document.getElementById("artist-name");

const artists = [
  "Nicki Minaj",
  "Doja Cat",
  "Kendrick Lamar"
];

function updateCarousel() {
  track.style.transform = `translateX(-${currentSlide * 250}px)`;
  artistName.textContent = artists[currentSlide];
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % artists.length;
  updateCarousel();
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + artists.length) % artists.length;
  updateCarousel();
}

/* Auto-slide every 4 seconds */
setInterval(nextSlide, 4000);

