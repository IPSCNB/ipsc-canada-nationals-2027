const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
menuBtn?.addEventListener('click', () => nav.classList.toggle('open'));

document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

document.getElementById('year').textContent = new Date().getFullYear();

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

function updateCountdown(){
  const box = document.querySelector('.countdown');
  if(!box) return;
  const target = new Date(box.dataset.target).getTime();
  const now = Date.now();
  let diff = Math.max(0, target - now);
  const days = Math.floor(diff / (1000*60*60*24)); diff -= days*(1000*60*60*24);
  const hours = Math.floor(diff / (1000*60*60)); diff -= hours*(1000*60*60);
  const minutes = Math.floor(diff / (1000*60)); diff -= minutes*(1000*60);
  const seconds = Math.floor(diff / 1000);
  document.getElementById('days').textContent = String(days).padStart(2,'0');
  document.getElementById('hours').textContent = String(hours).padStart(2,'0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2,'0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2,'0');
}
updateCountdown();
setInterval(updateCountdown, 1000);
menuBtn?.addEventListener('click',()=>menuBtn.setAttribute('aria-expanded',String(nav.classList.contains('open'))));
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menuBtn?.setAttribute('aria-expanded','false')));

// Prefer the locally hosted sponsor logo; retain the existing image and text as fallbacks.
const presentingLogo = document.querySelector('.presenting-logo');
function showSponsorFallback(){
  if(!presentingLogo) return;
  if(presentingLogo.dataset.fallbackSrc && presentingLogo.dataset.fallbackAttempted !== 'true'){
    presentingLogo.dataset.fallbackAttempted = 'true';
    presentingLogo.src = presentingLogo.dataset.fallbackSrc;
    return;
  }
  presentingLogo.hidden = true;
  const fallback = document.querySelector('.presenting-logo-fallback');
  if(fallback) fallback.hidden = false;
}
presentingLogo?.addEventListener('error',showSponsorFallback);
if(presentingLogo?.complete && !presentingLogo.naturalWidth) showSponsorFallback();
