const $ = s => document.querySelector(s);
document.documentElement.classList.add('js');

/* ===== PROYECTOS: edita aquí. Imágenes en assets/projects/ =====
   Portada: project-01.jpg · Galería: project-01-a.jpg y project-01-b.jpg */
const cats = ['Marca','Identidad visual','Diseño gráfico','Marketing digital','Redes sociales','Diseño editorial','Multimedia','Comunicación B2B','Publicidad'];
const projects = cats.map((category, i) => ({
  num: String(i + 1).padStart(2, '0'),
  name: `Proyecto ${String(i + 1).padStart(2, '0')}`,
  category, year: '2026',
  desc: '[Descripción breve del proyecto]',
  goal: '[Objetivo]', concept: '[Concepto creativo]',
  solution: '[Solución]', tools: '[Herramientas utilizadas]'
}));

const cover = (p, suffix = '') => `<span class="cover"><b>${p.num}</b><img src="assets/projects/project-${p.num}${suffix}.jpg" alt="${p.name}${suffix}" onerror="this.remove()"></span>`;

$('#grid').innerHTML = projects.map((p, i) => `<button class="work reveal" data-i="${i}"><span class="cv">${cover(p)}<em class="chip">${p.category}</em><em class="no">${p.num}</em><span class="view">Ver proyecto <i>→</i></span></span><h3>${p.name}</h3><small>${p.desc}</small></button>`).join('');

const modal = $('#modal');
let cur = 0;
const open = i => {
  cur = (i + projects.length) % projects.length;
  const p = projects[cur], views = ['', '-a', '-b'];
  $('#mCount').textContent = `${p.num} / ${String(projects.length).padStart(2, '0')}`;
  $('#mBody').innerHTML = `<div class="case"><div class="viewer"><div class="stagepic" id="stagepic">${cover(p)}</div><div class="thumbs">${views.map((v, n) => `<button data-v="${v}" aria-pressed="${!n}" aria-label="Imagen ${n + 1}">${cover(p, v)}</button>`).join('')}</div></div>
  <aside class="meta"><div class="chips"><span class="g">${p.category}</span><span>${p.year}</span><span>No. ${p.num}</span></div><h2 id="mTitle">${p.name}</h2><p class="lead">${p.desc}</p>
  ${[['Objetivo', p.goal], ['Concepto creativo', p.concept], ['Solución', p.solution], ['Herramientas', p.tools]].map(([t, v]) => `<div class="blk"><small>${t}</small><p>${v}</p></div>`).join('')}</aside></div>`;
  $('#mBody').scrollTop = 0;
  if (!modal.open) modal.showModal();
};
$('#mBody').onclick = e => {
  const t = e.target.closest('.thumbs button'); if (!t) return;
  document.querySelectorAll('.thumbs button').forEach(b => b.setAttribute('aria-pressed', b === t));
  $('#stagepic').innerHTML = cover(projects[cur], t.dataset.v);
};
$('#grid').onclick = e => { const c = e.target.closest('.work'); if (c) open(+c.dataset.i); };
$('#prev').onclick = () => open(cur - 1);
$('#next').onclick = () => open(cur + 1);
$('#close').onclick = () => modal.close();
modal.onclick = e => { if (e.target === modal) modal.close(); };
modal.addEventListener('keydown', e => { if (e.key === 'ArrowRight') open(cur + 1); if (e.key === 'ArrowLeft') open(cur - 1); });

// [nombre, categoría, sigla de respaldo, icono devicon]
const dev = n => `https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/${n}.svg`;
const tools = [
 ['Photoshop','Adobe CC','Ps','photoshop/photoshop-original'],['Illustrator','Adobe CC','Ai','illustrator/illustrator-plain'],
 ['After Effects','Adobe CC','Ae','aftereffects/aftereffects-original'],['Premiere Pro','Adobe CC','Pr','premierepro/premierepro-original'],
 ['InDesign','Adobe CC','Id'],['Figma','Diseño','Fg','figma/figma-original'],['Relume','Diseño','Re'],['HubSpot','Marketing','Hs'],
 ['VS Code','Desarrollo','VS','vscode/vscode-original'],['GitHub','Desarrollo','GH','github/github-original'],
 ['WordPress','Desarrollo','Wp','wordpress/wordpress-plain'],['Microsoft Office','Productividad','Of'],
 ['Blender','Otras','Bl','blender/blender-original'],['Herramientas de IA','Otras','IA']
];
/* ===== Áreas: habilidades + herramientas (edita la relación aquí) ===== */
const areas = [
 ['Diseño creativo','Diseño gráfico,Branding,Identidad visual,Dirección de arte,Diseño publicitario,Diseño editorial','Photoshop,Illustrator,InDesign,Herramientas de IA'],
 ['Diseño digital','Contenido digital,Diseño para redes,Landing pages,Comunicación B2B,Email marketing,Diseño de interfaces','Figma,Relume,VS Code,GitHub,WordPress'],
 ['Multimedia','Edición de video,Motion graphics básico,Producción multimedia,Narrativa visual','After Effects,Premiere Pro,Blender'],
 ['Marketing','Contenido digital,HubSpot,Formularios,Landing pages,Análisis de datos,Comunicación visual','HubSpot,WordPress,Microsoft Office']
];
const info = {
 'Diseño gráfico':'Piezas claras para digital e impreso.','Branding':'Personalidad y voz visual para una marca.','Identidad visual':'Logo, color, tipografía y sus reglas de uso.','Dirección de arte':'Un concepto que une todas las piezas.','Diseño publicitario':'Gráficas de campaña con un mensaje directo.','Diseño editorial':'Composición ordenada para leer con gusto.',
 'Contenido digital':'Piezas adaptadas a cada canal.','Diseño para redes':'Publicaciones pensadas para frenar el scroll.','Landing pages':'Páginas enfocadas en una sola acción.','Comunicación B2B':'Mensajes claros para empresas.','Email marketing':'Correos con jerarquía y llamados visibles.','Diseño de interfaces':'Pantallas ordenadas y fáciles de usar.',
 'Edición de video':'Cortes, ritmo y subtítulos.','Motion graphics básico':'Animaciones sencillas que explican.','Producción multimedia':'Imagen, video y sonido en una pieza.','Narrativa visual':'Una historia con orden e intención.',
 'HubSpot':'Correos y contenidos de campaña.','Formularios':'Captura de datos sin fricción.','Análisis de datos':'Lectura de resultados para ajustar.','Comunicación visual':'Ideas que se entienden de un vistazo.'
};

/* ===== Logos: 1) assets/icons/<slug>.svg (pon aquí el oficial 2026)  2) CDN  3) icono dibujado ===== */
const tile = (txt, fg, bg) => `<span class="tile" style="background:${bg};color:${fg}">${txt}</span>`;
const sc = (slug, hex) => `https://cdn.simpleicons.org/${slug}/${hex}`;
const brand = {
 'Photoshop': ['photoshop', tile('Ps', '#31A8FF', '#001E36')],
 'Illustrator': ['illustrator', tile('Ai', '#FF9A00', '#330000')],
 'After Effects': ['after-effects', tile('Ae', '#D291FF', '#00005B')],
 'Premiere Pro': ['premiere-pro', tile('Pr', '#EA77FF', '#00005B')],
 'InDesign': ['indesign', tile('Id', '#FF3366', '#49021F')],
 'Figma': ['figma', tile('Fg', '#fff', '#292929'), sc('figma', 'F24E1E')],
 'Relume': ['relume', tile('R', '#111', '#fff')],
 'HubSpot': ['hubspot', tile('Hs', '#fff', '#FF7A59'), sc('hubspot', 'FF7A59')],
 'VS Code': ['vscode', tile('VS', '#fff', '#007ACC'), sc('visualstudiocode', '007ACC')],
 'GitHub': ['github', tile('GH', '#fff', '#292929'), sc('github', 'FFFFFF')],
 'WordPress': ['wordpress', tile('Wp', '#fff', '#21759B'), sc('wordpress', '21759B')],
 'Microsoft Office': ['office', '<span class="tile ms"><span></span><span></span><span></span><span></span></span>'],
 'Blender': ['blender', tile('Bl', '#fff', '#E87D0D'), sc('blender', 'E87D0D')],
 'Herramientas de IA': ['ia', '<span class="tile ai">✦</span>']
};
const catOf = n => tools.find(t => t[0] === n)[1];
const logo = n => `<span class="lg"><img src="assets/icons/${brand[n][0]}.svg" alt="" data-n="${n}"></span>`;
document.addEventListener('error', e => {
  const i = e.target; if (i.tagName !== 'IMG' || !i.dataset.n) return;
  const b = brand[i.dataset.n];
  if (b[2] && !i.dataset.cdn) { i.dataset.cdn = 1; i.src = b[2]; } else i.outerHTML = b[1];
}, true);
const chipT = n => `<span class="tl">${logo(n)}${n}</span>`;

/* ===== Rectángulo único: todas las apps a la vista ===== */
$('#rcount').textContent = `${tools.length} apps y herramientas`;
$('#rgrid').innerHTML = tools.map((t, i) => `<div class="app" style="--i:${i}">${logo(t[0])}<b>${t[0]}</b><small>${t[1]}</small></div>`).join('');

/* Habilidades: 4 áreas + dos cintas. Tocar un área resalta sus habilidades */
const icons = [
 '<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>',
 '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
 '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>',
 '<path d="M5 20v-6M12 20V6M19 20v-10"/>'
];
const map = {};
areas.forEach(([n, sk], i) => sk.split(',').forEach(s => (map[s] = map[s] || []).push(i)));
const skillNames = Object.keys(map);
const pill = s => `<span class="sp" data-a="${map[s].join(',')}" title="${info[s]}">${s}</span>`;
const strip = list => { const one = list.map(pill).join(''); return one + one + one + one; };
const half = Math.ceil(skillNames.length / 2);
$('#rsk').innerHTML = `<div class="areas">${areas.map(([n, sk], i) => `<button class="acard" data-i="${i}" aria-pressed="false"><span class="ic2"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[i]}</svg></span><span><b>${n}</b><small>${sk.split(',').length} habilidades</small></span></button>`).join('')}</div>
 <div class="mqrow"><div>${strip(skillNames.slice(0, half))}</div></div>
 <div class="mqrow rev"><div>${strip(skillNames.slice(half))}</div></div>`;
$('#rsk').onclick = e => {
  const c = e.target.closest('.acard'); if (!c) return;
  const on = c.getAttribute('aria-pressed') !== 'true';
  document.querySelectorAll('.acard').forEach(x => x.setAttribute('aria-pressed', x === c && on));
  document.querySelectorAll('.sp').forEach(p => p.classList.toggle('dim', on && !p.dataset.a.split(',').includes(c.dataset.i)));
  document.querySelectorAll('.sp').forEach(p => p.classList.toggle('hit', on && p.dataset.a.split(',').includes(c.dataset.i)));
};
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); } }), { threshold: .15 }).observe($('#rack'));

/* ===== Proceso: paneles que se expanden ===== */
const steps = [
 ['Descubrir','Comprender el contexto, las necesidades y los objetivos.','Brief,Objetivo,Público'],
 ['Conceptualizar','Desarrollar ideas, referencias y dirección creativa.','Moodboard,Concepto,Bocetos'],
 ['Diseñar','Transformar conceptos en soluciones visuales.','Propuesta,Piezas,Prototipo'],
 ['Refinar','Perfeccionar detalles y optimizar resultados.','Ajustes,Revisión,Pruebas'],
 ['Entregar','Entregar soluciones visuales coherentes y funcionales.','Archivos finales,Formatos,Guía de uso']
];
$('#road').innerHTML = steps.map(([t, d, out], i) => `<button class="glass step" aria-expanded="${!i}"><b>0${i + 1}</b><h3>${t}</h3><div><p>${d}</p><ul class="tags">${out.split(',').map(o => `<li>${o}</li>`).join('')}</ul></div></button>`).join('');
const openStep = e => {
  const s = e.target.closest('.step'); if (!s) return;
  [...$('#road').children].forEach(x => x.setAttribute('aria-expanded', x === s));
};
$('#road').onclick = openStep;
$('#road').onpointerover = e => e.pointerType === 'mouse' && openStep(e);

const burger = $('#burger'), nav = $('#nav');
const menu = open => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.onclick = () => menu(!nav.classList.contains('open'));
nav.onclick = () => menu(false);

const reveal = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('show'); reveal.unobserve(e.target); }
}), { threshold: .1 });
document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));

const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) nav.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50%' });
document.querySelectorAll('section').forEach(s => spy.observe(s));

addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#bar').style.transform = `scaleX(${scrollY / max})`;
}, { passive: true });

/* Filtros de proyectos */
$('#filters').innerHTML = ['Todos', ...cats].map((c, i) => `<button aria-pressed="${!i}">${c}</button>`).join('');
$('#filters').onclick = e => {
  const c = e.target.closest('button'); if (!c) return;
  [...$('#filters').children].forEach(b => b.setAttribute('aria-pressed', b === c));
  const all = c.textContent === 'Todos';
  $('#grid').classList.toggle('filtered', !all);
  document.querySelectorAll('.work').forEach(w => {
    w.hidden = !all && projects[w.dataset.i].category !== c.textContent;
    w.classList.add('show');
  });
};

/* Luz que sigue el cursor en las tarjetas */
addEventListener('pointermove', e => {
  const el = e.target.closest('.glass'); if (!el) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--x', e.clientX - r.left + 'px');
  el.style.setProperty('--y', e.clientY - r.top + 'px');
});

/* Fondo: red de puntos en movimiento */
const fx = $('#fx'), ctx = fx.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let dots = [];
const size = () => {
  fx.width = innerWidth; fx.height = innerHeight;
  dots = Array.from({ length: Math.min(70, innerWidth / 18) }, () => ({ x: Math.random() * fx.width, y: Math.random() * fx.height, a: (Math.random() - .5) * .3, b: (Math.random() - .5) * .3 }));
  if (still) draw();
};
function draw() {
  ctx.clearRect(0, 0, fx.width, fx.height);
  dots.forEach((d, i) => {
    d.x = (d.x + d.a + fx.width) % fx.width; d.y = (d.y + d.b + fx.height) % fx.height;
    ctx.fillStyle = '#2ecc7188'; ctx.fillRect(d.x, d.y, 2, 2);
    dots.slice(i + 1).forEach(o => {
      const k = Math.hypot(d.x - o.x, d.y - o.y);
      if (k < 130) { ctx.strokeStyle = `rgba(46,204,113,${.18 * (1 - k / 130)})`; ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(o.x, o.y); ctx.stroke(); }
    });
  });
  if (!still) requestAnimationFrame(draw);
}
addEventListener('resize', size); size(); if (!still) draw();

/* Revelado escalonado: cada elemento entra con un pequeño retraso */
document.querySelectorAll('.reveal').forEach(el => {
  const i = [...el.parentElement.children].indexOf(el);
  el.style.setProperty('--d', Math.min(i, 8) * 70 + 'ms');
});


/* Celular: se inclina suavemente siguiendo el cursor */
const ph = $('.phone');
if (ph && !still && matchMedia('(hover:hover)').matches) {
  let tx = 0, ty = 0, cx = 0, cy = 0;
  addEventListener('pointermove', e => { tx = (e.clientX / innerWidth - .5) * 18; ty = (e.clientY / innerHeight - .5) * -12; }, { passive: true });
  (function tilt() {
    cx += (tx - cx) * .07; cy += (ty - cy) * .07;
    ph.style.transform = `perspective(1000px) rotateY(${cx.toFixed(2)}deg) rotateX(${cy.toFixed(2)}deg)`;
    requestAnimationFrame(tilt);
  })();
}

/* ===== Contacto: edita tus datos SOLO aquí ===== */
const CONTACT = {
  email: 'tucorreo@ejemplo.com',
  instagram: 'https://instagram.com/tuusuario',
  behance: 'https://behance.net/tuusuario',
  github: 'https://github.com/tuusuario'
};
document.querySelectorAll('[data-c]').forEach(a => {
  const v = CONTACT[a.dataset.c];
  a.href = a.dataset.c === 'email' ? `mailto:${v}` : v;
  const t = a.querySelector('b'); if (t) t.textContent = v.replace(/^https?:\/\/(www\.)?/, '');
});
const ICONS = { instagram: 'instagram', behance: 'behance', github: 'github' };
document.querySelectorAll('img[data-icon]').forEach(img => {
  const k = img.dataset.icon;
  img.src = `https://cdn.jsdelivr.net/npm/simple-icons@11.14.0/icons/${ICONS[k]}.svg`;
  img.onerror = () => img.replaceWith(k[0].toUpperCase());
});
$('#copyBtn').onclick = async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText(CONTACT.email); b.textContent = '¡Copiado!'; }
  catch { b.textContent = CONTACT.email; }
  setTimeout(() => b.textContent = 'Copiar correo', 2200);
};
