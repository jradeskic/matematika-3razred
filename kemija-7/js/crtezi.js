/* Cesticni crteza kao SVG. Isti opis uvijek daje isti crtez (generator sa sjemenom).
   Model: cvrsto = gusto slozene cestice u pravilnom bloku; tekuce = cestice se skoro
   dodiruju, ali nepravilno; plinovito = cestice jako udaljene; dno = talog (hrpa). */
(function () {
  const KEMIJA = window.KEMIJA;
  const BOJE = { H: "#ffffff", O: "#e0544f", N: "#3f6fd1", C: "#4a4f57", S: "#f2d14b", Fe: "#9aa0a6",
    Cu: "#e08a3c", Na: "#8e5bc7", Cl: "#4caf6a", I: "#4b2a7a", X: "#6fa8b5", Y: "#d9a86c" };
  const POLUMJER = { H: 4, O: 6.5 };
  const R = a => POLUMJER[a] || 6;

  // FNV-1a hash teksta i mulberry32 generator
  function hash(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function generator(sjeme) {
    let a = sjeme >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const SIRINA = 200, VISINA = 150;
  // granice u koje moraju stati SVI atomi (ne samo sredista); okvir ima 3 px zraka
  const GRANICE = {
    kutija: { x0: 8, x1: 192, y0: 8, y1: 142 },
    casa: { x0: 46, x1: 154, y0: 16, y1: 135 }
  };

  // oblik jedne cestice: atomi s pomacima, opseg (l,d,g,b) i polumjer opisane kruznice
  function oblik(atomi, s) {
    const k = atomi.length;
    let poz;
    if (k === 1) poz = [[0, 0]];
    else if (k === 2) poz = [[-3.75, 0], [3.75, 0]];
    else {
      // sredisnji atom je onaj koji se razlikuje od druga dva (H2O: O), inace prvi
      let c = 0;
      if (atomi[0] === atomi[2] && atomi[1] !== atomi[0]) c = 1;
      else if (atomi[0] === atomi[1] && atomi[2] !== atomi[0]) c = 2;
      const ostali = [0, 1, 2].filter(i => i !== c);
      poz = [];
      // s ugljikom u sredini cestica je ravna (CO2, CS2: X-C-X), ostale su savijene kao H2O
      if (atomi[c] === "C") { poz[c] = [0, 0]; poz[ostali[0]] = [-9.5, 0]; poz[ostali[1]] = [9.5, 0]; }
      else { poz[c] = [0, -3.5]; poz[ostali[0]] = [-7, 3.5]; poz[ostali[1]] = [7, 3.5]; }
    }
    const at = atomi.map((n, i) => ({ n, dx: poz[i][0] * s, dy: poz[i][1] * s, r: R(n) * s }));
    return {
      at,
      l: Math.max(...at.map(a => a.r - a.dx)), d: Math.max(...at.map(a => a.r + a.dx)),
      g: Math.max(...at.map(a => a.r - a.dy)), b: Math.max(...at.map(a => a.r + a.dy)),
      rp: Math.max(...at.map(a => Math.hypot(a.dx, a.dy) + a.r))
    };
  }

  // Zajednicki raspored svih cestica pri mjerilu s. Redoslijed: talog, resetka, tekuce, plin;
  // svaka sljedeca skupina zaobilazi vec postavljene cestice. Vraca { cestice, uspjeh, vrhTekuceg }.
  function rasporedi(opis, s, rnd) {
    const B = GRANICE[opis.okvir] || GRANICE.kutija;
    const postavljene = [];
    let uspjeh = true, vrhTekuceg = null;
    const bazeni = { dno: [], resetka: [], tekuce: [], plin: [] };
    opis.cestice.forEach((skupina, gi) => {
      for (let i = 0; i < skupina.broj; i++) bazeni[skupina.raspored].push({ gi, o: oblik(skupina.atomi, s) });
    });
    const unutra = (x, y, o) => x - o.l >= B.x0 && x + o.d <= B.x1 && y - o.g >= B.y0 && y + o.b <= B.y1;
    const slobodno = (x, y, o, m) => postavljene.every(q => Math.hypot(q.x - x, q.y - y) >= q.o.rp + o.rp + m);
    // kao slobodno, ali po atomima: cestice se smiju uglaviti jedna uz drugu (H2O nije krug)
    const sudar = (x1, y1, o1, x2, y2, o2, m) => Math.hypot(x2 - x1, y2 - y1) < o1.rp + o2.rp + m &&
      o1.at.some(a => o2.at.some(b => Math.hypot(x2 + b.dx - x1 - a.dx, y2 + b.dy - y1 - a.dy) < a.r + b.r + m));
    const prazno = (x, y, o, m) => postavljene.every(q => !sudar(q.x, q.y, q.o, x, y, o, m));
    // pokusaj s nasumicnim pomakom, pa bez njega; false ako ne stane
    function stavi(c, x, y, jit) {
      const kandidati = jit ? [[x + (rnd() * 2 - 1) * jit, y + (rnd() * 2 - 1) * jit], [x, y]] : [[x, y]];
      for (const [px, py] of kandidati) {
        if (unutra(px, py, c.o) && prazno(px, py, c.o, 0.2)) {
          postavljene.push({ gi: c.gi, o: c.o, x: px, y: py });
          return true;
        }
      }
      return false;
    }
    const izmijesaj = l => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } };
    const maxRp = l => Math.max(...l.map(c => c.o.rp));
    const sirina = B.x1 - B.x0, cx = (B.x0 + B.x1) / 2;

    // talog: hrpa, redovi odozdo, svaki sljedeci uzi; susjedni redovi su pomaknuti za pola razmaka
    const dno = bazeni.dno;
    if (dno.length) {
      izmijesaj(dno);
      const rp = maxRp(dno), d = 2 * rp + 3, n = dno.length;
      const cmax = Math.max(1, Math.floor((sirina - 2 * rp - d) / d) + 1);
      let b = 1; while (b * (b + 1) / 2 < n) b++;
      b = Math.min(b, cmax);
      const maxRedova = Math.floor((B.y1 - B.y0 - 2 * rp) / (0.866 * d)) + 1;
      let brojevi = null;
      for (const korak of [1, 0.5, 0.34, 0.2]) {
        const r = []; let ukupno = 0;
        for (let k = 0; ukupno < n && k <= maxRedova; k++) { const c = Math.max(1, b - Math.floor(k * korak)); r.push(c); ukupno += c; }
        if (ukupno >= n) { brojevi = r; break; }
      }
      if (!brojevi) { uspjeh = false; brojevi = [cmax]; }
      let ostalo = n, faza = 0;
      for (let k = 0; ostalo > 0; k++) {
        const puni = brojevi[k] === undefined ? cmax : brojevi[k];
        const c = Math.min(puni, ostalo);
        let e = 0;
        if (k > 0) { e = (((faza + d / 2 + (puni - 1) / 2 * d) % d) + d) % d; if (e > d / 2) e -= d; }
        faza = (((e - (puni - 1) / 2 * d) % d) + d) % d;
        for (let i = 0; i < c; i++) {
          const x = cx + (i - (c - 1) / 2) * d + e, y = B.y1 - rp - k * 0.866 * d;
          if (!stavi(dno[n - ostalo + i], x, y, 0.8)) uspjeh = false;
        }
        ostalo -= c;
      }
    }

    // resetka: pravilan blok cestica koje se dodiruju; stupci tako da su redovi puni, zadnji se centrira
    const rs = bazeni.resetka;
    if (rs.length) {
      izmijesaj(rs);
      const n = rs.length, rp = maxRp(rs), d = 2 * rp + 0.6;
      const cmax = Math.max(1, Math.floor((sirina - 2 * rp) / d) + 1);
      let c = 1, najbolji = Infinity;
      for (let k = 1; k <= Math.min(cmax, n); k++) {
        const ocjena = (n % k === 0 ? 0 : 1.5) + Math.abs(k - Math.sqrt(n * 1.3));
        if (ocjena < najbolji) { najbolji = ocjena; c = k; }
      }
      for (let i = 0; i < n; i++) {
        const red = Math.floor(i / c), uRedu = Math.min(c, n - red * c);
        const x = cx + ((i % c) - (uRedu - 1) / 2) * d, y = B.y1 - rp - red * d;
        if (!stavi(rs[i], x, y, 0)) uspjeh = false;
      }
    }

    // tekucina: sesterokutni raspored odozdo, susjedi gusto jedan uz drugi (po atomima, ne po
    // obuhvatnoj kruznici), s pomakom da redovi nisu pravilni; ravna povrsina
    const tk = bazeni.tekuce;
    if (tk.length) {
      izmijesaj(tk);
      const n = tk.length;
      const oblici = tk.map(c => c.o).filter((o, i, a) => a.findIndex(p => p.at.length === o.at.length &&
        p.at.every((x, k) => x.n === o.at[k].n)) === i);
      const tipican = tk.reduce((m, c) => c.o.rp > m.rp ? c.o : m, tk[0].o);
      // najmanji razmak resetke pri kojem se nijedan par oblika ne dodiruje (razmak atoma >= 1.2)
      const dodir = d => oblici.some(a => oblici.some(b =>
        sudar(0, 0, a, d, 0, b, 1.2) || sudar(0, 0, a, d / 2, 0.866 * d, b, 1.2) || sudar(0, 0, a, -d / 2, 0.866 * d, b, 1.2)));
      let d = 2 * tipican.rp + 3.8;
      for (let k = 0; k < 2 * tipican.rp + 3.8; k += 0.25) { if (!dodir(k)) { d = k; break; } }
      const rub = Math.max(tipican.l, tipican.d);
      const stupaca = Math.max(1, Math.floor((sirina - 2 * rub - d / 2) / d) + 1);
      const x0 = cx - ((stupaca - 1) * d + d / 2) / 2;
      let ostalo = n;
      for (let r = 0; ostalo > 0; r++) {
        const y = B.y1 - tipican.b - r * 0.866 * d;
        if (y - tipican.g < B.y0) { uspjeh = false; break; }
        const slobodni = [];
        for (let i = 0; i < stupaca; i++) {
          const x = x0 + (r % 2) * d / 2 + i * d;
          if (prazno(x, y, tipican, 0.2)) slobodni.push(x);
        }
        let uzmi = slobodni;
        if (slobodni.length > ostalo) { const od = Math.floor((slobodni.length - ostalo) / 2); uzmi = slobodni.slice(od, od + ostalo); }
        uzmi.forEach(x => { if (stavi(tk[n - ostalo], x, y, 2)) ostalo--; });
      }
      if (ostalo > 0) uspjeh = false;
    }

    // plin: svaka cestica na mjesto najudaljenije od ostalih i od stijenki (najbolji od 40 kandidata).
    // Drzi se ZAZOR od okvira, a uz tekucinu ostaje iznad njezine povrsine.
    const pl = bazeni.plin;
    const ZAZOR = 3;
    let dnoPlina = B.y1 - ZAZOR;
    if (tk.length) {
      const vrh = Math.min(...postavljene.filter(q => ["tekuce", "dno"].includes(opis.cestice[q.gi].raspored)).map(q => q.y - q.o.g));
      if (Number.isFinite(vrh)) dnoPlina = Math.min(dnoPlina, vrh - 2.5 - 2);
    }
    izmijesaj(pl);
    pl.forEach(c => {
      let naj = null, najOcjena = -Infinity;
      const xa = B.x0 + ZAZOR + c.o.l, xb = B.x1 - ZAZOR - c.o.d, ya = B.y0 + ZAZOR + c.o.g, yb = dnoPlina - c.o.b;
      if (xb >= xa && yb >= ya) for (let t = 0; t < 40; t++) {
        const x = xa + rnd() * (xb - xa), y = ya + rnd() * (yb - ya);
        if (!slobodno(x, y, c.o, 2)) continue;
        const zid = Math.min(x - c.o.l - B.x0, B.x1 - x - c.o.d, y - c.o.g - B.y0, dnoPlina + ZAZOR - y - c.o.b);
        const ocjena = postavljene.reduce((m, q) => Math.min(m, Math.hypot(q.x - x, q.y - y) - q.o.rp - c.o.rp), 2 * zid);
        if (ocjena > najOcjena) { najOcjena = ocjena; naj = { x, y }; }
      }
      if (!naj || !stavi(c, naj.x, naj.y, 0)) uspjeh = false;
    });

    if (bazeni.tekuce.length) postavljene.filter(q => ["tekuce", "dno"].includes(opis.cestice[q.gi].raspored)).forEach(q => {
      const v = q.y - q.o.g;
      vrhTekuceg = vrhTekuceg === null ? v : Math.min(vrhTekuceg, v);
    });
    return { cestice: postavljene, uspjeh, vrhTekuceg };
  }

  function cestica(o, x, y, raspored) {
    let s = '<g class="cestica" data-x="' + x.toFixed(1) + '" data-y="' + y.toFixed(1) + '" data-raspored="' + KEMIJA.esc(raspored) + '">';
    o.at.forEach(a => {
      s += '<circle cx="' + (x + a.dx).toFixed(1) + '" cy="' + (y + a.dy).toFixed(1) + '" r="' + a.r.toFixed(2) +
        '" fill="' + BOJE[a.n] + '" stroke="#333" stroke-width="0.8"/>';
    });
    return s + "</g>";
  }

  KEMIJA.crtez = function (opis) {
    const sjeme = hash(JSON.stringify(opis));
    const natpis = KEMIJA.esc(opis.natpis || "");
    // ako ne stane, cestice se smanje (cijeli crtez isto); ishod ovisi samo o opisu
    let r = null;
    for (let mjerilo = 1; mjerilo >= 0.45; mjerilo -= 0.1) {
      r = rasporedi(opis, mjerilo, generator(sjeme));
      if (r.uspjeh) break;
    }
    const tijelo = r.cestice.map(q => cestica(q.o, q.x, q.y, opis.cestice[q.gi].raspored)).join("");
    let okvir;
    if (opis.okvir === "casa") {
      okvir = '<path d="M40 14 L44 132 Q44 140 52 140 L148 140 Q156 140 156 132 L160 14" fill="none" stroke="#555" stroke-width="2.5" stroke-linecap="round"/>';
      if (r.vrhTekuceg !== null) {
        // povrsina tekucine tik iznad najvise cestice; stijenka je blago kosa
        const y = Math.max(15, r.vrhTekuceg - 2.5), zid = v => 40 + 4 * (v - 14) / 118;
        const crta = "M" + zid(y).toFixed(1) + " " + y.toFixed(1) + " L" + (200 - zid(y)).toFixed(1) + " " + y.toFixed(1);
        okvir = '<path d="' + crta + ' L156 132 Q156 140 148 140 L52 140 Q44 140 44 132 Z" fill="#cfe6f5" fill-opacity="0.7"/>' +
          okvir + '<path d="' + crta + '" stroke="#5a9bc7" stroke-width="1" stroke-dasharray="3 3"/>';
      }
    } else {
      okvir = '<rect x="4" y="4" width="192" height="142" rx="6" fill="none" stroke="#555" stroke-width="2.5"/>';
    }
    return '<figure class="crtez" style="margin:8px 0;text-align:center">' +
      '<svg viewBox="0 0 ' + SIRINA + " " + VISINA + '" width="100%" style="max-width:360px;height:auto;background:#f6f8fa;border-radius:8px"' +
      ' role="img" aria-label="' + natpis + '">' + okvir + tijelo + "</svg>" +
      (natpis ? "<figcaption>" + natpis + "</figcaption>" : "") + "</figure>";
  };
})();
