
// Make "Learn Guitar with Erastus" vibrate
const text = document.getElementById('vibrate-text');

setInterval(() => {
  const x = (Math.random() - 0.5) * 4; // shake left/right
  const y = (Math.random() - 0.5) * 4; // shake up/down
  text.style.transform = `translate(${x}px, ${y}px)`;
}, 50); // shake speed
