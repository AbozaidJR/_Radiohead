// EDITABLE TRACK DATA
// Put a path or URL to an audio file in the `src` field for each song.
// Example: src: "audio/airbag.mp3"
// This template intentionally ships without copyrighted recordings.
const tracks = [
  { album:"bends", albumTitle:"The Bends", title:"Planet Telex", src:"" },
  { album:"bends", albumTitle:"The Bends", title:"The Bends", src:"" },
  { album:"bends", albumTitle:"The Bends", title:"High and Dry", src:"" },
  { album:"bends", albumTitle:"The Bends", title:"Fake Plastic Trees", src:"" },
  { album:"bends", albumTitle:"The Bends", title:"Bones", src:"" },
  { album:"bends", albumTitle:"The Bends", title:"(Nice Dream)", src:"" },
  { album:"bends", albumTitle:"The Bends", title:"Just", src:"" },
  { album:"bends", albumTitle:"The Bends", title:"My Iron Lung", src:"" },
  { album:"bends", albumTitle:"The Bends", title:"Bullet Proof ... I Wish I Was", src:"" },
  { album:"bends", albumTitle:"The Bends", title:"Black Star", src:"" },
  { album:"bends", albumTitle:"The Bends", title:"Sulk", src:"" },
  { album:"bends", albumTitle:"The Bends", title:"Street Spirit (Fade Out)", src:"" },

  { album:"okcomputer", albumTitle:"OK Computer", title:"Airbag", src:"" },
  { album:"okcomputer", albumTitle:"OK Computer", title:"Paranoid Android", src:"" },
  { album:"okcomputer", albumTitle:"OK Computer", title:"Subterranean Homesick Alien", src:"" },
  { album:"okcomputer", albumTitle:"OK Computer", title:"Exit Music (For a Film)", src:"" },
  { album:"okcomputer", albumTitle:"OK Computer", title:"Let Down", src:"" },
  { album:"okcomputer", albumTitle:"OK Computer", title:"Karma Police", src:"" },
  { album:"okcomputer", albumTitle:"OK Computer", title:"Fitter Happier", src:"" },
  { album:"okcomputer", albumTitle:"OK Computer", title:"Electioneering", src:"" },
  { album:"okcomputer", albumTitle:"OK Computer", title:"Climbing Up the Walls", src:"" },
  { album:"okcomputer", albumTitle:"OK Computer", title:"No Surprises", src:"" },
  { album:"okcomputer", albumTitle:"OK Computer", title:"Lucky", src:"" },
  { album:"okcomputer", albumTitle:"OK Computer", title:"The Tourist", src:"" },

  { album:"rainbows", albumTitle:"In Rainbows", title:"15 Step", src:"" },
  { album:"rainbows", albumTitle:"In Rainbows", title:"Bodysnatchers", src:"" },
  { album:"rainbows", albumTitle:"In Rainbows", title:"Nude", src:"" },
  { album:"rainbows", albumTitle:"In Rainbows", title:"Weird Fishes/Arpeggi", src:"" },
  { album:"rainbows", albumTitle:"In Rainbows", title:"All I Need", src:"" },
  { album:"rainbows", albumTitle:"In Rainbows", title:"Faust Arp", src:"" },
  { album:"rainbows", albumTitle:"In Rainbows", title:"Reckoner", src:"" },
  { album:"rainbows", albumTitle:"In Rainbows", title:"House of Cards", src:"" },
  { album:"rainbows", albumTitle:"In Rainbows", title:"Jigsaw Falling into Place", src:"" },
  { album:"rainbows", albumTitle:"In Rainbows", title:"Videotape", src:"" }
];

const audio = document.getElementById("audio");
const trackList = document.getElementById("trackList");
const nowTitle = document.getElementById("nowTitle");
const nowAlbum = document.getElementById("nowAlbum");
const miniArt = document.getElementById("miniArt");
const playPause = document.getElementById("playPause");
const seekBar = document.getElementById("seekBar");
const timeLabel = document.getElementById("timeLabel");
const controlTitle = document.getElementById("controlTitle");
const visualizer = document.querySelector(".visualizer");
let activeIndex = -1;
let filter = "all";

const albumColours = {
  bends:"linear-gradient(135deg,#c5b7a2,#777e79)",
  okcomputer:"linear-gradient(135deg,#e5e5d9,#91a8aa)",
  rainbows:"linear-gradient(135deg,#ed6846,#5556a5)"
};
const formatTime = seconds => {
  if (!Number.isFinite(seconds)) return "0:00";
  return `${Math.floor(seconds/60)}:${String(Math.floor(seconds%60)).padStart(2,"0")}`;
};

function renderTracks() {
  const visible = tracks.map((track,index)=>({...track,index})).filter(t=>filter==="all"||t.album===filter);
  trackList.innerHTML = visible.map(t=>`
    <div class="track-row ${t.index===activeIndex?"current":""}" data-index="${t.index}" role="button" tabindex="0" aria-label="Play ${t.title}">
      <span class="track-number">${String(t.index+1).padStart(2,"0")}</span>
      <span class="track-name">${t.title}</span>
      <span class="track-album">${t.albumTitle}</span>
      <button class="track-play" type="button" tabindex="-1" aria-hidden="true">${t.index===activeIndex&&!audio.paused?"Ⅱ":"▶"}</button>
    </div>`).join("");
  document.getElementById("trackCount").textContent = `${visible.length} TRACKS`;
}
function selectTrack(index, autoplay=true) {
  const track=tracks[index];
  if(!track) return;
  activeIndex=index;
  nowTitle.textContent=track.title;
  nowAlbum.textContent=track.albumTitle;
  controlTitle.textContent=track.title.toUpperCase();
  miniArt.style.background=albumColours[track.album];
  miniArt.querySelector("span").textContent=track.albumTitle.toUpperCase();
  miniArt.querySelector("b").textContent=track.title;
  if(!track.src) {
    audio.removeAttribute("src");
    audio.load();
    playPause.textContent="▶";
    visualizer.classList.add("paused");
    renderTracks();
    if(autoplay) alert(`Add an audio file path for "${track.title}" in script.js to play this track.`);
    return;
  }
  audio.src=track.src;
  audio.load();
  if(autoplay) audio.play().catch(()=>{});
  renderTracks();
}
trackList.addEventListener("click",e=>{
  const row=e.target.closest(".track-row");
  if(!row) return;
  const index=Number(row.dataset.index);
  if(index===activeIndex && audio.src) {
    if(audio.paused) audio.play(); else audio.pause();
  } else selectTrack(index,true);
});
trackList.addEventListener("keydown",e=>{
  if((e.key==="Enter"||e.key===" ")&&e.target.classList.contains("track-row")) {
    e.preventDefault(); selectTrack(Number(e.target.dataset.index),true);
  }
});
document.querySelectorAll(".filter").forEach(button=>button.addEventListener("click",()=>{
  document.querySelector(".filter.active").classList.remove("active");
  button.classList.add("active"); filter=button.dataset.filter; renderTracks();
}));
document.querySelectorAll(".album-open").forEach(button=>button.addEventListener("click",()=>{
  filter=button.closest(".album-card").dataset.album;
  document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter===filter));
  renderTracks(); document.getElementById("listen").scrollIntoView({behavior:"smooth"});
}));
playPause.addEventListener("click",()=>{
  if(activeIndex<0){selectTrack(0,true);return;}
  if(!audio.src){selectTrack(activeIndex,true);return;}
  if(audio.paused) audio.play(); else audio.pause();
});
audio.addEventListener("play",()=>{playPause.textContent="Ⅱ";visualizer.classList.remove("paused");renderTracks();});
audio.addEventListener("pause",()=>{playPause.textContent="▶";visualizer.classList.add("paused");renderTracks();});
audio.addEventListener("timeupdate",()=>{
  if(audio.duration){seekBar.value=(audio.currentTime/audio.duration)*100;timeLabel.textContent=`${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;}
});
audio.addEventListener("loadedmetadata",()=>{timeLabel.textContent=`0:00 / ${formatTime(audio.duration)}`;});
audio.addEventListener("ended",()=>{
  if(activeIndex<tracks.length-1) selectTrack(activeIndex+1,true);
});
seekBar.addEventListener("input",()=>{if(audio.duration)audio.currentTime=(seekBar.value/100)*audio.duration;});
document.getElementById("volume").addEventListener("input",e=>audio.volume=Number(e.target.value));

const themeToggle=document.getElementById("themeToggle");
themeToggle.addEventListener("click",()=>{
  const dark=document.documentElement.dataset.theme!=="dark";
  document.documentElement.dataset.theme=dark?"dark":"light";
  themeToggle.querySelector(".theme-label").textContent=dark?"LIGHT MODE":"DARK MODE";
  themeToggle.querySelector(".theme-icon").textContent=dark?"☼":"◐";
});
renderTracks();
visualizer.classList.add("paused");

// SONG SEARCH FEATURE
const songSearch = document.getElementById("songSearch");

songSearch.addEventListener("input", function() {
    const search = this.value.toLowerCase();

    document.querySelectorAll(".track-row").forEach(row => {
        const songName = row
            .querySelector(".track-name")
            .textContent.toLowerCase();

        row.style.display = songName.includes(search)
            ? "grid"
            : "none";
    });
});

// BACK TO TOP FUNCTION

const topButton = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    topButton.classList.toggle("show", window.scrollY > 400);
});

topButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
