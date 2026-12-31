// Шутка: пять нажатий на микрофон вверху страницы. Сам микрофон устройства не используется.
// Плеер YouTube готовится с первого нажатия: без звука запускается, набирает буфер и встаёт на начало.
{
const $ = i => document.getElementById(i), box = $('rick'), ID = 'dQw4w9WgXcQ'; let p = null, open = false, asked = false, timer = 0;
const load = () => {
  if (asked) return; asked = true;
  window.onYouTubeIframeAPIReady = () => { p = new YT.Player('rickv', { host: 'https://www.youtube-nocookie.com', videoId: ID, width: '100%', height: '100%', playerVars: { playsinline: 1, rel: 0, origin: location.origin }, events: {
    onReady: e => { p.ok = true; if (open) sing(); else { e.target.mute(); e.target.playVideo(); } },
    onStateChange: e => { if (e.data == 1 && !open) { p.pauseVideo(); p.seekTo(0, true); } if (e.data == 0 && open) shut(); },
    onError: () => { p.bad = true; if (open) fail(); } } }); };
  const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = () => { asked = false; if (open) fail(); }; document.head.append(s);
};
const fail = () => { $('rickno').hidden = false; };
const sing = () => { p.seekTo(0, true); p.unMute(); p.setVolume(60); p.playVideo();
  // если браузер не разрешил звук без нажатия, играем тихо: звук включается в самом плеере
  timer = setTimeout(() => { if (open && ![1, 3].includes(p.getPlayerState())) { p.mute(); p.playVideo(); } }, 1800); };
const shut = () => { open = false; clearTimeout(timer); box.classList.remove('on'); box.inert = true; document.documentElement.style.overflow = ''; if (p?.ok) p.pauseVideo(); $('mic').focus({ preventScroll: true }); };
const show = () => { open = true; $('rickno').hidden = true; box.inert = false; box.classList.add('on'); document.documentElement.style.overflow = 'hidden'; $('rickx').focus(); load(); if (p?.bad) fail(); else if (p?.ok) sing(); };
const mic = $('mic'), say = $('micm'), M = say.dataset.m.split('|'); let n = 0, idle = 0;
// вибрация нарастает с каждым нажатием; на iPhone браузер её не поддерживает
const BZ = [30, [40, 50, 40], [60, 50, 60, 50, 60], [90, 40, 90, 40, 160], [120, 60, 120, 60, 120, 60, 400]];
const level = k => { n = k; mic.style.setProperty('--n', n); say.classList.remove('on'); void say.offsetWidth; if (M[n - 1]) { say.textContent = M[n - 1]; say.classList.add('on'); } };
mic.onclick = () => { load(); clearTimeout(idle); level(n + 1); navigator.vibrate?.(BZ[n - 1]); mic.classList.remove('hit'); void mic.offsetWidth; mic.classList.add('hit'); if (n >= 5) { show(); level(0); } else idle = setTimeout(() => level(0), 15000); };
$('rickx').onclick = shut; document.addEventListener('keydown', e => { if (e.key == 'Escape' && open) shut(); });
}
