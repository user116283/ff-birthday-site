// Play wish audio on button click
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.querySelector('.make-wish-btn');
  const audio = document.getElementById('wish-audio');
  if (!btn || !audio) return;
  btn.addEventListener('click', async () => {
    try {
      audio.currentTime = 0;
      await audio.play();
    } catch (err) {
      console.error('Audio play failed:', err);
      // fallback
      const src = audio.querySelector('source')?.src || audio.src;
      if (src) new Audio(src).play().catch(e => console.error('fallback failed', e));
    }
  });

  // accessibility: Space/Enter activates the button
  btn.addEventListener('keydown', (ev) => {
    if (ev.key === ' ' || ev.key === 'Enter') {
      ev.preventDefault();
      btn.click();
    }
  });
});

// Place stickers on the screen
document.addEventListener('DOMContentLoaded', () => {
  const wrapper = document.querySelector('.wrapper');
  const left = document.querySelector('.sticker.left');
  const right = document.querySelector('.sticker.right');
  if (!wrapper || !left || !right) return;

  function placeStickers() {
    const rect = wrapper.getBoundingClientRect();
    // place stickers relative to wrapper (outside the edges a bit)
    const gap = 8; // distance from wrapper edge
    // left: slightly above-left corner of wrapper
    left.style.left = Math.max(8, rect.left - (left.offsetWidth / 2) ) + 'px';
    left.style.top  = Math.max(8, rect.top  - (left.offsetHeight / 2)) + 'px';
    // right: slightly above-right corner of wrapper
    right.style.left = Math.min(window.innerWidth - right.offsetWidth - 8, rect.right - (right.offsetWidth / 2)) + 'px';
    right.style.top  = Math.max(8, rect.top - (right.offsetHeight / 2)) + 'px';

    // give each sticker a slightly different, fixed rotation for "sticker" feel
    left.style.transform  = 'rotate(' + (-8 + 2 * Math.random()).toFixed(1) + 'deg)';
    right.style.transform = 'rotate(' + (6  + 2 * Math.random()).toFixed(1) + 'deg)';
  }

  // initial layout and on resize/scroll
  placeStickers();
  window.addEventListener('resize', placeStickers);
  window.addEventListener('scroll', placeStickers);
});

// --- BACKGROUND MUSIC AUTOPLAY FIX ---
document.addEventListener('DOMContentLoaded', () => {
    const bgMusic = document.getElementById('background-music');

    // This function will attempt to play the music when called
    const playMusic = () => {
        if (bgMusic && bgMusic.paused) {
            bgMusic.volume = 0.5; // Set volume (e.g., to 50%)
            bgMusic.play().then(() => {
                console.log("Background music started successfully.");
                // OPTIONAL: Remove the listener once music starts
                document.removeEventListener('click', playMusic);
                document.removeEventListener('keydown', playMusic);
            }).catch(e => {
                console.log("Music play blocked, waiting for user interaction:", e);
            });
        }
    };

    // 1. Attempt to play when the user clicks anywhere on the page
    document.addEventListener('click', playMusic);
    
    // 2. Also try to play when the user presses a key
    document.addEventListener('keydown', playMusic);
    
    // 3. (Optional) Force the audio to start when the 'Make a Wish' button is clicked

    // const wishButton = document.querySelector('.birthday-box .cta');
    // if (wishButton) {
    //     wishButton.addEventListener('click', playMusic);
    // }
});