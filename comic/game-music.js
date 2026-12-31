/* added by the game (tools/sync-comic.py), Roy 31 Dec: opened from the game, the comic's music plays through the game's own sound,
   which a phone already lets play, so chapter 1's track starts the moment the comic menu opens and carries on into chapter 1 */
(() => {
  let P = null; try { P = window.parent !== window && window.parent.COMIC_MUSIC ? window.parent : null; } catch (_){}
  if (!P || !new URLSearchParams(location.search).has('open')) return;
  window.GAME_MUSIC = p => { let t = null; for (const k of window.COMIC.tracks) if (parseInt(String(k.from), 10) - 1 <= p) t = k; P.COMIC_MUSIC(t && t.file ? 'comic/' + t.file : null); };
})();
