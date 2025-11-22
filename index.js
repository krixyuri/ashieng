// script.js — spelling game logic

const correctWord = "imissyou"; // correct answer (no spaces)
const input = document.getElementById('answer');
const submitBtn = document.getElementById('submitBtn');
const resetBtn = document.getElementById('resetBtn');
const message = document.getElementById('message');

const overlay = document.getElementById('overlay');
const relaxVideo = document.getElementById('relaxVideo');
const closeOverlay = document.getElementById('closeOverlay');
const replayVideo = document.getElementById('replayVideo');

let firstTouchDone = false;

// Try to focus input on load — many mobiles won't open keyboard until a user interaction
window.addEventListener('DOMContentLoaded', () => {
  // set a small timeout to increase chance of focusing
  setTimeout(() => {
    try { input.focus(); } catch(e){}
  }, 200);
});

// If user touches screen, focus input (this counts as interaction and often allows keyboard)
function onFirstTouch() {
  if (firstTouchDone) return;
  firstTouchDone = true;
  try { input.focus(); } catch(e){}
  // remove listener after first touch
  document.removeEventListener('touchstart', onFirstTouch);
}
document.addEventListener('touchstart', onFirstTouch, {passive:true});

// submit on click or Enter key
submitBtn.addEventListener('click', checkAnswer);
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    checkAnswer();
  }
});

resetBtn.addEventListener('click', resetGame);

function checkAnswer(){
  const val = input.value.trim().toLowerCase();
  if (!val) {
    showMessage('Type something first', '#d9534f');
    return;
  }

  if (val === correctWord) {
    showMessage('Correct! ❤️', '#2a9d8f');
    // show overlay and play video
    showOverlayAndPlay();
  } else {
    showMessage('Wrong spelling. Try again.', '#d9534f');
    // optional: small vibration if supported
    if (navigator.vibrate) navigator.vibrate(80);
  }
}

function showMessage(text, color){
  message.textContent = text;
  message.style.color = color || '#333';
}

// overlay controls
function showOverlayAndPlay(){
  overlay.classList.remove('hidden');
  overlay.setAttribute('aria-hidden','false');

  // ensure video muted & playsinline (see HTML attributes) — try to play
  relaxVideo.currentTime = 0;
  const playPromise = relaxVideo.play();
  if (playPromise && typeof playPromise.then === 'function') {
    playPromise.catch((err) => {
      // autoplay prevented; keep video visible and let user press play
      console.warn('Autoplay prevented:', err);
    });
  }
}

function hideOverlay(){
  overlay.classList.add('hidden');
  overlay.setAttribute('aria-hidden','true');
  try { relaxVideo.pause(); relaxVideo.currentTime = 0; } catch(e){}
}

// close & replay buttons
closeOverlay.addEventListener('click', () => {
  hideOverlay();
  // clear input so user can try again or play again
  input.value = '';
  input.focus();
});

replayVideo.addEventListener('click', () => {
  try { relaxVideo.currentTime = 0; relaxVideo.play(); } catch(e){}
});

// also hide overlay when clicking outside the card (optional)
overlay.addEventListener('click', (ev) => {
  if (ev.target === overlay) hideOverlay();
});

// reset game
function resetGame(){
  input.value = '';
  input.focus();
  showMessage('', '#333');
  hideOverlay();
}
