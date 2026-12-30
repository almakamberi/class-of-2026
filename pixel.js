// Nxënës pixel-art që punojnë nëpër faqe: ecin, shkruajnë në laptop dhe festojnë me diplomë.
// Vendos <div class="pix"></div> kudo në faqe; skripti vizaton një skenë të vogël brenda.
{
  const S = 4; // madhësia e një pikseli në ekran
  // Hartat e figurave: . bosh, h flokë, s lëkurë, e sy, t bluzë, p pantallona, b këpucë,
  // l laptop, L ekrani, d diplomë, r fjongo, c kapelë, k tavolinë
  const F = {
    walk1: ['...hhhh...', '..hhhhhh..', '..hhssse..', '..hsssss..', '...ssss...', '....ss....', '..tttttt..', '.tttttttt.', '.st.tt.ts.', '...tttt...', '...pppp...', '..pp..pp..', '.pp....pp.', '.bb....bb.'],
    walk2: ['...hhhh...', '..hhhhhh..', '..hhssse..', '..hsssss..', '...ssss...', '....ss....', '..tttttt..', '.tttttttt.', '..stttts..', '...tttt...', '...pppp...', '...pppp...', '...pp.pp..', '...bb.bb..'],
    type1: ['...hhhh...', '..hhhhhh..', '..hssssh..', '..sesses..', '...ssss...', '....ss....', '..tttttt..', '.tttttttt.', '.sllllll..', '..lLLLLl..', '..lLlLLl..', 'kkkkkkkkkk', '..k....k..', '..k....k..'],
    type2: ['...hhhh...', '..hhhhhh..', '..hssssh..', '..sesses..', '...ssss...', '....ss....', '..tttttt..', '.tttttttt.', '..llllllls', '..lLLlLl..', '..lLLLLl..', 'kkkkkkkkkk', '..k....k..', '..k....k..'],
    party: ['.d......d.', '.ds.cc.sd.', '..sccccs..', '..shhhhs..', '..sesses..', '..tssss t.', '..tttttt..', '..tttttt..', '...tttt...', '...tttt...', '...pppp...', '..pp..pp..', '..p....p..', '..b....b..'],
  };
  const LOOKS = [
    { h: '#2B1B12', s: '#F1C9A5', t: '#9C51E8', p: '#1F2547' },
    { h: '#5A3A22', s: '#E0AC85', t: '#9CDD2E', p: '#2A2A2A' },
    { h: '#111111', s: '#C68A62', t: '#0F8CFA', p: '#30334A' },
    { h: '#8A5A2B', s: '#F6D3B5', t: '#FF2E30', p: '#1F2547' },
    { h: '#3B2414', s: '#D99B73', t: '#F59E0B', p: '#253A2A' },
  ];
  const fixed = { e: '#10131A', b: '#0B0C14', l: '#2B2F3A', L: '#9CDD2E', d: '#FFFFFF', r: '#FF2E30', c: '#10131A', k: '#8B5E34' };
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const sprite = (ctx, name, x, y, look, flip) => {
    const rows = F[name];
    rows.forEach((row, j) => [...row].forEach((ch, i) => {
      if (ch === '.' || ch === ' ') return;
      ctx.fillStyle = look[ch] || fixed[ch];
      ctx.fillRect(Math.round(x + (flip ? 9 - i : i)), Math.round(y + j), 1, 1);
    }));
  };

  const scene = el => {
    const c = document.createElement('canvas');
    c.setAttribute('aria-hidden', 'true');
    el.appendChild(c);
    const ctx = c.getContext('2d');
    let W = 0, H = 22, kids = [], t = 0, on = true;
    const setup = () => {
      W = Math.max(60, Math.floor(el.clientWidth / S));
      c.width = W; c.height = H;
      c.style.width = W * S + 'px'; c.style.height = H * S + 'px';
      const n = Math.max(3, Math.min(9, Math.floor(W / 45)));
      kids = Array.from({ length: n }, (_, i) => {
        const role = ['walk', 'type', 'walk', 'party', 'type', 'walk', 'type', 'party', 'walk'][i];
        return { role, x: (W - 12) * (i + 0.5) / n, dir: i % 2 ? -1 : 1, look: LOOKS[(i + (el.dataset.seed | 0)) % LOOKS.length], v: 0.18 + (i % 3) * 0.06, ph: i * 17 };
      });
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(16,19,26,.12)';
      ctx.fillRect(0, H - 2, W, 1);
      for (const k of kids) {
        const f = Math.floor((t + k.ph) / 10) % 2;
        if (k.role === 'walk') {
          if (!still) { k.x += k.v * k.dir; if (k.x < 0 || k.x > W - 10) k.dir *= -1; }
          sprite(ctx, f ? 'walk1' : 'walk2', k.x, H - 16, k.look, k.dir < 0);
        } else if (k.role === 'type') {
          sprite(ctx, f ? 'type1' : 'type2', k.x, H - 16, k.look, false);
          if (!still && (t + k.ph) % 40 < 20) { ctx.fillStyle = '#9CDD2E'; ctx.fillRect(k.x + 4, H - 19, 1, 1); ctx.fillRect(k.x + 6, H - 20, 1, 1); }
        } else {
          const up = still ? 0 : Math.max(0, Math.sin((t + k.ph) / 9)) * 4;
          sprite(ctx, 'party', k.x, H - 16 - up, k.look, false);
        }
      }
    };
    const loop = () => { if (on) { t++; draw(); } if (!still) requestAnimationFrame(loop); };
    setup(); draw();
    const ro = new ResizeObserver(() => { setup(); draw(); });
    ro.observe(el);
    const io = new IntersectionObserver(es => { on = es[0].isIntersecting; });
    io.observe(el);
    if (!still) requestAnimationFrame(loop);
  };
  document.querySelectorAll('.pix').forEach(scene);
}
