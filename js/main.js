// Theme persistence
window.onload = () => {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.body.className = savedTheme;
  console.log('Theme:', savedTheme);
};

// Adblock check placeholder
function detectAdBlock() {
  let bait = document.createElement('div');
  bait.className = 'ad-banner';
  document.body.appendChild(bait);

  setTimeout(() => {
    if (bait.offsetHeight === 0) {
      document.body.innerHTML = '🚫 الرجاء تعطيل مانع الإعلانات لعرض المحتوى.';
    }
  }, 100);
}

detectAdBlock();