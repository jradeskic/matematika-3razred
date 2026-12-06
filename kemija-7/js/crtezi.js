/* Cesticni crtezi kao SVG. Isti opis uvijek daje isti crtez (generator sa sjemenom). */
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
  // podrucja u koja smiju doci sredista cestica (rub je 14 px od okvira)
  const PODRUCJE = {
    kutija: { x0: 18, x1: 182, y0: 18, y1: 132 },
    casa: { x0: 54, x1: 146, y0: 34, y1: 126 }
  };

  // pozicije za jedan raspored; n cestica, vraca [{x,y}]
  function polozaji(raspored, n, p, rnd) {
    const sir = p.x1 - p.x0, vis = p.y1 - p.y0, izlaz = [];
    if (raspored === "resetka") {
      const stupaca = Math.max(1, Math.min(n, Math.ceil(Math.sqrt(n * sir / vis))));
      const redova = Math.ceil(n / stupaca);
      const dx = Math.min(22, sir / stupaca), dy = Math.min(22, vis / redova);
      const ox = p.x0 + (sir - dx * (stupaca - 1)) / 2, oy = p.y0 + (vis - dy * (redova - 1)) / 2;
      for (let i = 0; i < n; i++) izlaz.push({ x: ox + (i % stupaca) * dx, y: oy + Math.floor(i / stupaca) * dy });
    } else if (raspored === "dno") {
      // hrpa: redovi odozdo, svaka dva reda uza za jednu cesticu
      const dx = 14, dy = 10, najviseURedu = Math.max(1, Math.floor(sir / dx));
      let red = 0;
      while (izlaz.length < n) {
        const u = Math.max(1, najviseURedu - Math.floor(red / 2));
        const ox = p.x0 + (sir - dx * (u - 1)) / 2;
        for (let i = 0; i < u && izlaz.length < n; i++) {
          izlaz.push({ x: ox + i * dx + (rnd() - 0.5) * 3, y: Math.max(p.y0, p.y1 - red * dy) + (rnd() - 0.5) * 2 });
        }
        red++;
      }
    } else {
      // tekuce: donjih ~65 % prostora, blizu; plin: cijeli prostor, daleko
      const y0 = raspored === "tekuce" ? p.y1 - vis * 0.65 : p.y0;
      const visina = p.y1 - y0;
      let razmak = raspored === "tekuce" ? 15 : Math.min(40, Math.sqrt((sir * visina) / n) * 0.9);
      for (let i = 0; i < n; i++) {
        let najbolja = null, najboljaUdaljenost = -1;
        for (let pokusaj = 0; pokusaj < 40; pokusaj++) {
          const c = { x: p.x0 + rnd() * sir, y: y0 + rnd() * visina };
          const d = izlaz.reduce((m, o) => Math.min(m, Math.hypot(o.x - c.x, o.y - c.y)), Infinity);
          if (d >= razmak) { najbolja = c; break; }
          if (d > najboljaUdaljenost) { najboljaUdaljenost = d; najbolja = c; }
        }
        izlaz.push(najbolja);
        if (izlaz.length % 8 === 0 && raspored === "tekuce") razmak = Math.max(11, razmak - 1);
      }
    }
    return izlaz;
  }

  function cestica(atomi, x, y) {
    const k = atomi.length;
    let s = '<g class="cestica" data-x="' + x.toFixed(1) + '" data-y="' + y.toFixed(1) + '">';
    atomi.forEach((a, i) => {
      const dx = (i - (k - 1) / 2) * 7.5;
      const dy = k === 3 && i === 1 ? -4 : (k === 3 ? 2 : 0);
      s += '<circle cx="' + (x + dx).toFixed(1) + '" cy="' + (y + dy).toFixed(1) + '" r="' + R(a) +
        '" fill="' + BOJE[a] + '" stroke="#333" stroke-width="0.8"/>';
    });
    return s + "</g>";
  }

  KEMIJA.crtez = function (opis) {
    const rnd = generator(hash(JSON.stringify(opis)));
    const p = PODRUCJE[opis.okvir] || PODRUCJE.kutija;
    const natpis = KEMIJA.esc(opis.natpis || "");
    // sve cestice istog rasporeda dijele isti prostor, pa se ne preklapaju medu skupinama
    const bazeni = {};
    (opis.cestice || []).forEach((skupina, gi) => {
      for (let i = 0; i < skupina.broj; i++) (bazeni[skupina.raspored] = bazeni[skupina.raspored] || []).push(gi);
    });
    let tijelo = "";
    Object.keys(bazeni).forEach(r => {
      const lista = bazeni[r];
      for (let i = lista.length - 1; i > 0; i--) {   // izmijesaj skupine
        const j = Math.floor(rnd() * (i + 1)); [lista[i], lista[j]] = [lista[j], lista[i]];
      }
      polozaji(r, lista.length, p, rnd).forEach((pos, i) => {
        tijelo += cestica(opis.cestice[lista[i]].atomi, pos.x, pos.y);
      });
    });
    const okvir = opis.okvir === "casa"
      ? '<path d="M40 14 L44 132 Q44 140 52 140 L148 140 Q156 140 156 132 L160 14" fill="none" stroke="#555" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M44.4 62 L155.6 62" stroke="#7fb6d9" stroke-width="1" stroke-dasharray="3 3"/>'
      : '<rect x="4" y="4" width="192" height="142" rx="6" fill="none" stroke="#555" stroke-width="2.5"/>';
    return '<figure class="crtez" style="margin:8px 0;text-align:center">' +
      '<svg viewBox="0 0 ' + SIRINA + " " + VISINA + '" width="100%" style="max-width:360px;height:auto;background:#f6f8fa;border-radius:8px"' +
      ' role="img" aria-label="' + natpis + '">' + okvir + tijelo + "</svg>" +
      (natpis ? "<figcaption>" + natpis + "</figcaption>" : "") + "</figure>";
  };
})();
