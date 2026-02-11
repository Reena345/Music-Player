const songs = [
  {name:"Song 1", src:"/music/1.mp3"},
  {name:"Song 2", src:"/music/2.mp3"},
  {name:"Song 3", src:"/music/3.mp3"},
  {name:"Song 4", src:"/music/4.mp3"},
  {name:"Song 5", src:"/music/5.mp3"},
  {name:"Song 6", src:"/music/6.mp3"},
  {name:"Song 7", src:"/music/7.mp3"},
  {name:"Song 8", src:"/music/8.mp3"},
  {name:"Song 9", src:"/music/9.mp3"},
  {name:"Song 10", src:"/music/10.mp3"},
  {name:"Song 11", src:"/music/11.mp3"},
  {name:"Song 12", src:"/music/12.mp3"},
  {name:"Song 13", src:"/music/13.mp3"},
  {name:"Song 14", src:"/music/14.mp3"}
];

let index = 0;
const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

audio.volume = 0.5;

// Play/Pause toggle
function playPause(){
  if(audio.paused){
    audio.play();
    playBtn.innerHTML = '<i class="fas fa-pause"></i>';
  } else {
    audio.pause();
    playBtn.innerHTML = '<i class="fas fa-play"></i>';
  }
}

// Play song by index
function playSong(i){
  index = i;
  audio.src = songs[i].src;
  audio.play();
  playBtn.innerHTML = '<i class="fas fa-pause"></i>';
  updateActiveCard();
}

// Next / Previous
function nextSong(){
  index = (index + 1) % songs.length;
  playSong(index);
}
function prevSong(){
  index = (index - 1 + songs.length) % songs.length;
  playSong(index);
}

// Update progress bar
audio.addEventListener("timeupdate", ()=>{
  progress.value = (audio.currentTime / audio.duration) * 100 || 0;
});

// Seek song
progress.addEventListener("input", ()=>{
  audio.currentTime = (progress.value / 100) * audio.duration;
});

// Volume
volume.addEventListener("input", ()=>{
  audio.volume = volume.value;
});

// Highlight active card
function updateActiveCard(){
  document.querySelectorAll('.card').forEach((c,i)=>{
    c.classList.toggle('active', i===index);
  });
}

// Reset play button on song end
audio.onended = ()=>{ playBtn.innerHTML = '<i class="fas fa-play"></i>'; };

// Buttons
playBtn.addEventListener("click", playPause);
prevBtn.addEventListener("click", prevSong);
nextBtn.addEventListener("click", nextSong);

// Playlist click
document.querySelectorAll('.card').forEach(card=>{
  card.addEventListener("click", ()=>{
    const i = parseInt(card.getAttribute("data-index"));
    playSong(i);
  });
});
