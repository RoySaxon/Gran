/* added by the game (tools/sync-comic.py), Roy 31 Dec: when the game opens the comic it opens on this chapter menu.
   Chapters 1 to 4 are free; each level chapter unlocks when that level is finished (the game passes ?open=riverside,countryside,...).
   The menu plays chapter 1's music, and chapter 1 keeps it going; the cover shows only before chapter 1; every other chapter opens
   on its own first page with its own music. Locked chapters are grey, and a tap has that level's boss say what to beat. */
(() => {
  const Q = new URLSearchParams(location.search); if (!Q.has('open')) return;   // opened on its own (not from the game): the reader as it is
  const C = window.COMIC, G = C.game, $ = id => document.getElementById(id);
  const OPEN = new Set((Q.get('open') || '').split(',').filter(Boolean)), ALL = Q.get('all') === '1';
  const REAL = G.real;   // pages actually drawn (the "To be continued" page comes after them)
  const free = c => c.unlock === 'free' || ALL || OPEN.has(c.unlock);
  const drawn = c => c.from - 1 < REAL;
  const chOf = n => { let k = 0; C.chapters.forEach((c, i) => { if (c.from - 1 <= n) k = i; }); return k; };
  document.body.classList.add('gm');
  // the controls explainer moves off the cover into the info panel
  const how = [...document.querySelectorAll('#how p')].map(p => p.outerHTML).join('');
  const m = document.createElement('div'); m.id = 'gmenu'; m.className = 'on';
  m.innerHTML = '<div class="gtop"><h2>Chapters</h2><button id="ginfo" type="button" aria-label="About the comic">i</button></div><div id="glist"></div>';
  const say = document.createElement('div'); say.id = 'gsay'; say.innerHTML = '<div class="bub"><span class="who"></span><span class="txt"></span><br><button type="button">OK</button></div>';
  const ab = document.createElement('div'); ab.id = 'gabout';
  ab.innerHTML = '<div class="pan"><h3>About the comic</h3><p>' + G.about + '</p><h4>How to read it</h4>' + how + '<button type="button">Got it</button></div>';
  document.body.append(m, say, ab);
  let started = false, first = true;
  function tile(c, i){
    const ok = free(c), has = drawn(c);
    const sub = !ok ? 'Finish ' + c.level + ' to unlock' : has ? (c.unlock === 'free' ? 'Free' : 'Unlocked') : 'Coming soon';
    return '<li><button type="button" data-i="' + i + '" class="' + (!ok ? 'lock' : has ? '' : 'soon') + '" style="' + (c.thumb ? "background-image:url('" + c.thumb + "')" : '') + '"><span class="gk">' + c.title + '</span><span class="gt"><span class="gn"></span><span class="gs">' + sub + '</span></span></button></li>';
  }
  function draw(){
    const back = C.chapters.map((c, i) => [c, i]).filter(([c]) => c.unlock === 'free'), lv = C.chapters.map((c, i) => [c, i]).filter(([c]) => c.unlock !== 'free');
    $('glist').innerHTML = '<p class="gsec">Irina\u2019s story</p><ul>' + back.map(([c, i]) => tile(c, i)).join('') + '</ul><p class="gsec">The levels, from her side</p><ul>' + lv.map(([c, i]) => tile(c, i)).join('') + '</ul>';
    [...$('glist').querySelectorAll('.gn')].forEach(el => { el.textContent = C.chapters[+el.closest('button').dataset.i].name; });
  }
  draw();
  try { music(0); } catch (_){}   // the menu plays chapter 1's track
  const wake = () => { if (first){ first = false; try { unlock(); if (!started) music(0); } catch (_){} } };
  m.addEventListener('pointerdown', wake, true); m.addEventListener('touchstart', wake, { capture: true, passive: true });
  $('ginfo').addEventListener('click', e => { e.stopPropagation(); wake(); try { fx('tap'); } catch (_){} ab.classList.add('on'); });
  ab.addEventListener('click', e => { if (e.target === ab || e.target.tagName === 'BUTTON'){ try { fx('tap'); } catch (_){} ab.classList.remove('on'); } });
  say.addEventListener('click', () => { try { fx('tap'); } catch (_){} say.classList.remove('on'); });
  $('glist').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; wake(); try { fx('tap'); } catch (_){}
    const i = +b.dataset.i, c = C.chapters[i];
    if (!free(c)){ say.querySelector('.who').textContent = c.boss; say.querySelector('.txt').textContent = c.line; say.classList.add('on'); return; }
    if (!drawn(c)){ try { flash('This chapter is still being drawn'); } catch (_){} return; }
    m.classList.remove('on');
    if (started){ window.GAME_GO = true; try { goPage(c.from - 1); } catch (_){} window.GAME_GO = false; return; }
    if (i === 0){   // the cover, then chapter 1, with the menu's music carrying on
      document.body.classList.add('gcover');
      const cov = $('cover'), go = ev => { ev.stopPropagation(); ev.preventDefault(); cov.removeEventListener('click', go, true); document.body.classList.remove('gcover'); started = true; begin(0); };
      setTimeout(() => cov.addEventListener('click', go, true), 400); return;
    }
    started = true; begin(c.from - 1);
  });
  // the reader's own Chapters button opens this menu instead
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#chapters')){ e.stopImmediatePropagation(); e.preventDefault(); draw(); m.classList.add('on'); } }, true);
  // no reading on into a locked chapter, and no page turns behind the menu
  window.GAME_GATE = n => {
    if (window.GAME_GO) return true;
    if (m.classList.contains('on')) return false;
    if (n >= REAL) return true;   // the "To be continued" page
    const c = C.chapters[chOf(n)];
    if (!free(c)){ draw(); m.classList.add('on'); return false; }
    return true;
  };
})();
