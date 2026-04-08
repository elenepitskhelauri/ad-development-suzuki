const banner = document.querySelector('.banner-container');

function restartAnimation() {
  banner.classList.remove('play');
  void banner.offsetWidth;
  banner.classList.add('play');
}

window.addEventListener('load', () => {
  banner.classList.add('play');
  setInterval(restartAnimation, 14000);
});