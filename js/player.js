/* ───────────────────────────────────────────────────────────
   player.js
   Owns: playlist state, audio element, transport controls.
   Knows nothing about rain, particles, or nav — if you're
   debugging "why won't the music play," this is the only
   file you should ever need to open.
─────────────────────────────────────────────────────────── */

const tracks = [
  { name: "Car Drive By",              file: "audio/car-drive-by.mp3" },
  { name: "Daytime Forrest Bonfire",   file: "audio/daytime-forrest-bonfire.mp3" },
  { name: "Woodpecker Eating Distant", file: "audio/woodpecker-eating-distant.mp3" },
  { name: "Nebula",                    file: "audio/nebula-the-grey-room.mp3" },
  { name: "Obon Fog",                  file: "audio/obon-fog-the-mini-vandals.mp3" },
  { name: "Red Shift",                 file: "audio/red-shift-the-grey-room.mp3" },
  { name: "Burned Out",                file: "audio/burned-out-patrick-jordan-patrikios.mp3" },
  { name: "Highway Whispers",          file: "audio/highway-whispers-patrick-jordan-patrikios.mp3" },
];

function initPlayer() {
  // Guard: if the player markup isn't on this page, don't run any of this.
  // Lets you reuse player.js on a page that has no player without errors.
  const playBtn = document.getElementById('playBtn');
  if (!playBtn) return;

  const vinyl         = document.getElementById('vinyl');
  const progressBar   = document.querySelector('.progress-bar');
  const progressFill  = document.getElementById('progressFill');
  const progressThumb = document.getElementById('progressThumb');
  const currentTimeEl = document.getElementById('currentTime');
  const trackNameEl   = document.querySelector('.track-name');
  const trackSubEl    = document.querySelector('.track-sub');
  const prevBtn       = document.getElementById('prevBtn');
  const nextBtn       = document.getElementById('nextBtn');

  const audio = new Audio();
  audio.volume = 0.5;

  let currentIndex = 0;
  let isPlaying = false;
  let progressInterval = null;

  function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  }

  function updateProgressUI(percent, time) {
    progressFill.style.width = percent + '%';
    progressThumb.style.left = percent + '%';
    currentTimeEl.textContent = formatTime(time);
  }

  function loadTrack(index) {
    const track = tracks[index];
    audio.src = track.file;
    trackNameEl.textContent = track.name;
    trackSubEl.textContent = 'lofi beats · loading...';
    updateProgressUI(0, 0);

    audio.addEventListener('loadedmetadata', () => {
      trackSubEl.textContent = `lofi beats · ${formatTime(Math.floor(audio.duration))}`;
    }, { once: true });

    // A renamed/missing file shouldn't silently break the whole player —
    // skip to the next track and let the listener know in the UI.
    audio.addEventListener('error', () => {
      trackSubEl.textContent = 'couldn\u2019t load this track \u2014 skipping...';
      setTimeout(nextTrack, 1200);
    }, { once: true });
  }

  function play() {
    audio.play().catch(() => {
      // Browsers block autoplay without user interaction — this catch
      // prevents an uncaught promise rejection from showing in console.
      trackSubEl.textContent = 'tap play to start the music';
    });
    isPlaying = true;
    playBtn.textContent = '⏸';
    playBtn.setAttribute('aria-label', 'Pause');
    vinyl.classList.add('spinning');
    clearInterval(progressInterval);
    progressInterval = setInterval(syncProgress, 500);
  }

  function pause() {
    audio.pause();
    isPlaying = false;
    playBtn.textContent = '▶';
    playBtn.setAttribute('aria-label', 'Play');
    vinyl.classList.remove('spinning');
    clearInterval(progressInterval);
  }

  function nextTrack() {
    currentIndex = (currentIndex + 1) % tracks.length;
    loadTrack(currentIndex);
    if (isPlaying) play();
  }

  function prevTrack() {
    currentIndex = (currentIndex - 1 + tracks.length) % tracks.length;
    loadTrack(currentIndex);
    if (isPlaying) play();
  }

  function syncProgress() {
    if (!audio.duration) return;
    const percent = (audio.currentTime / audio.duration) * 100;
    updateProgressUI(percent, audio.currentTime);
  }

  playBtn.addEventListener('click', () => (isPlaying ? pause() : play()));
  prevBtn.addEventListener('click', prevTrack);
  nextBtn.addEventListener('click', nextTrack);
  audio.addEventListener('ended', nextTrack);

  progressBar.addEventListener('click', (e) => {
    if (!audio.duration) return;
    const percent = e.offsetX / progressBar.offsetWidth;
    audio.currentTime = percent * audio.duration;
    syncProgress();
  });

  loadTrack(currentIndex);
}

initPlayer();