// PROTOTYPE - NOT FOR PRODUCTION
// Small pixel signs in place of words on buttons whose meaning a picture tells: skip, understood, home, show me where.
// The words stay for screen readers and as a tooltip. One letter is one square: x gold, everything around it a dark edge.
'use strict';
const LAMBANG = {
  jalan_: ['..xxxxx....', '..xxxxxxx..', '..xxxxxxx..', '..xxxxx....', '..x........', '..x........', '..x...xx...', '..xxxxxxx..', '..xxxxxxx..', '......xx...'],
  serang_: ['........xxx', '.......xxxx', '......xxxx.', '.....xxxx..', 'x...xxxx...', 'xx.xxxx....', '.xxxxx.....', '..xxx......', '.xxxxx.....', 'xx..xx.....', 'x..........'],
  lewat: ['x....x....xx', 'xx...xx...xx', 'xxx..xxx..xx', 'xxxx.xxxx.xx', 'xxxxxxxxxxxx', 'xxxx.xxxx.xx', 'xxx..xxx..xx', 'xx...xx...xx', 'x....x....xx'],
  paham: ['.........xx', '........xxx', '.......xxx.', 'xx....xxx..', 'xxx..xxx...', '.xxxxxx....', '..xxxx.....', '...xx......'],
  rumah: ['.....x.....', '....xxx....', '...xxxxx...', '..xxxxxxx..', '.xxxxxxxxx.', 'xxxxxxxxxxx', '.xxxxxxxxx.', '.xxx...xxx.', '.xxx...xxx.', '.xxx...xxx.'],
  tombol: ['....xxx....', '....x.x....', '....x.x....', 'xxxxx.xxxxx', 'x.........x', 'xxxxx.xxxxx', '....x.x....', '....x.x....', '....xxx....'],
  suara: ['....x....x.', '...xx..x..x', 'xxxxx...x.x', 'xxxxx...x.x', 'xxxxx...x.x', 'xxxxx...x.x', '...xx..x..x', '....x....x.'],
  kamera: ['...xxxx....', 'xxxxxxxxxxx', 'xxxx...xxxx', 'xxx.xxx.xxx', 'xxx.xxx.xxx', 'xxx.xxx.xxx', 'xxxx...xxxx', 'xxxxxxxxxxx'],
  grafik: ['.....x.....', '.....x.....', '....xxx....', '.xxxxxxxxx.', '..xxxxxxx..', '...xxxxx...', '..xxx.xxx..', '..x.....x..'],
  bahasa: ['xxxxxxxxxxx', 'xxxxx.xxxxx', 'xxxx.x.xxxx', 'xxx.xxx.xxx', 'xxx.....xxx', 'xxx.xxx.xxx', 'xxxxxxxxxxx', '..xxx......', '..xx.......', '..x........'],
  penuh: ['xxxx...xxxx', 'x.........x', 'x.........x', '...........', 'x.........x', 'x.........x', 'xxxx...xxxx'],
  hati: ['.xxx...xxx.', 'xxxxx.xxxxx', 'xxxxxxxxxxx', 'xxxxxxxxxxx', '.xxxxxxxxx.', '..xxxxxxx..', '...xxxxx...', '....xxx....', '.....x.....'],
  tuts: ['xxxxxxxxxxxxx', 'x.x.x.x.x.x.x', 'xxxxxxxxxxxxx', 'xx.x.x.x.x.xx', 'xxxxxxxxxxxxx', 'xxx.......xxx', 'xxxxxxxxxxxxx'],
  kembali: ['....x......', '...xx......', '..xxx......', '.xxxxxxxxxx', 'xxxxxxxxxxx', '.xxxxxxxxxx', '..xxx......', '...xx......', '....x......'],
  tanya: ['..xxxxx..', '.xx...xx.', '......xx.', '.....xx..', '....xx...', '....xx...', '.........', '....xx...'],
  letak: ['...xxxxx...', '..xxxxxxx..', '..xx...xx..', '..xx...xx..', '..xxxxxxx..', '...xxxxx...', '....xxx....', '....xxx....', '.....x.....', '...........', '..xxxxxxx..'],
};
function lambang(n, k = 2, c = '#ffd46a') { // k: size of one square on the screen
  const G = LAMBANG[n], w = G[0].length, h = G.length, on = (x, y) => G[y] && G[y][x] === 'x', run = f => { let d = ''; for (let y = -1; y <= h; y++) for (let x = -1; x <= w; x++) if (f(x, y)) { let e = x; while (f(e + 1, y) && e < w) e++; d += `M${x + 1} ${y + 1}h${e - x + 1}v1h-${e - x + 1}z`; x = e; } return d; };
  return `<svg class="lb" viewBox="0 0 ${w + 2} ${h + 2}" width="${(w + 2) * k}" height="${(h + 2) * k}" shape-rendering="crispEdges" aria-hidden="true"><path fill="#2a1409" d="${run((x, y) => on(x, y) || on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1))}"/><path fill="${c}" d="${run(on)}"/></svg>`;
}
for (const [id, k] of [['lw', 2], ['as', 2]]) { const b = document.getElementById(id); b.innerHTML = lambang('lewat', k); b.setAttribute('aria-label', 'Lewati'); b.title = 'Lewati'; }
