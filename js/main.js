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

$('#grid').innerHTML = projects.map((p, i) => `<button class="work reveal" data-i="${i}">${cover(p)}<h3>${p.name}</h3><small>${p.category}, ${p.year}. No. ${p.num}</small><small>${p.desc}</small></button>`).join('');

const modal = $('#modal');
$('#grid').onclick = e => {
  const card = e.target.closest('.work'); if (!card) return;
  const p = projects[card.dataset.i];
  $('#mBody').innerHTML = `${cover(p)}<h2 id="mTitle">${p.name}</h2><small>${p.category}, ${p.year}</small><div class="gallery">${cover(p,'-a')}${cover(p,'-b')}</div><div class="info">${[['Descripción',p.desc],['Objetivo',p.goal],['Concepto creativo',p.concept],['Solución',p.solution],['Herramientas',p.tools]].map(([t,v]) => `<div><h3>${t}</h3><p>${v}</p></div>`).join('')}</div>`;
  modal.showModal(); modal.scrollTop = 0;
};
$('#close').onclick = () => modal.close();
modal.onclick = e => { if (e.target === modal) modal.close(); };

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
$('#orbit').insertAdjacentHTML('beforeend', tools.map(([n, c, s, icon], i) => {
  const outer = i < 9, ang = (outer ? i * 40 : (i - 9) * 72 + 20) * Math.PI / 180, r = outer ? 43 : 25;
  return `<div class="planet" data-n="${n}" title="${n}" style="left:${50 + r * Math.cos(ang)}%;top:${50 + r * Math.sin(ang)}%">${icon ? `<img src="${dev(icon)}" alt="" onerror="this.replaceWith('${s}')">` : `<b>${s}</b>`}<small>${n}</small></div>`;
}).join(''));
$('#areas').innerHTML = areas.map((a, i) => `<button data-i="${i}">${a[0]}</button>`).join('');
const area = i => {
  const [name, sk, tl] = areas[i], used = tl.split(',');
  [...$('#areas').children].forEach((b, n) => b.setAttribute('aria-pressed', n == i));
  document.querySelectorAll('.planet').forEach(p => p.classList.toggle('lit', used.includes(p.dataset.n)));
  $('#core').textContent = name;
  $('#skillList').innerHTML = sk.split(',').map((s, n) => `<details name="skill" style="animation-delay:${n * 60}ms"${n ? '' : ' open'}><summary>${s}</summary><p>${info[s]}</p></details>`).join('');
  $('#toolInfo').textContent = '';
};
const info = {
 'Diseño gráfico':'Piezas claras para digital e impreso.','Branding':'Personalidad y voz visual para una marca.','Identidad visual':'Logo, color, tipografía y sus reglas de uso.','Dirección de arte':'Un concepto que une todas las piezas.','Diseño publicitario':'Gráficas de campaña con un mensaje directo.','Diseño editorial':'Composición ordenada para leer con gusto.',
 'Contenido digital':'Piezas adaptadas a cada canal.','Diseño para redes':'Publicaciones pensadas para frenar el scroll.','Landing pages':'Páginas enfocadas en una sola acción.','Comunicación B2B':'Mensajes claros para empresas.','Email marketing':'Correos con jerarquía y llamados visibles.','Diseño de interfaces':'Pantallas ordenadas y fáciles de usar.',
 'Edición de video':'Cortes, ritmo y subtítulos.','Motion graphics básico':'Animaciones sencillas que explican.','Producción multimedia':'Imagen, video y sonido en una pieza.','Narrativa visual':'Una historia con orden e intención.',
 'HubSpot':'Correos y contenidos de campaña.','Formularios':'Captura de datos sin fricción.','Análisis de datos':'Lectura de resultados para ajustar.','Comunicación visual':'Ideas que se entienden de un vistazo.'
};
$('#areas').onclick = e => e.target.dataset.i && area(e.target.dataset.i);
$('#orbit').onclick = e => {
  const p = e.target.closest('.planet'); if (!p) return;
  const n = p.dataset.n;
  if (!p.classList.contains('lit')) area(Math.max(0, areas.findIndex(a => a[2].split(',').includes(n))));
  document.querySelectorAll('.planet').forEach(x => x.classList.toggle('sel', x === p));
  $('#toolInfo').textContent = `${n}: lo uso en ${areas.filter(a => a[2].split(',').includes(n)).map(a => a[0].toLowerCase()).join(' y ')}.`;
};
area(0);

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
