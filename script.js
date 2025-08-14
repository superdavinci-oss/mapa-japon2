// ================= ICONOS DIV =================
function makeDivIcon(symbol, cls) {
  return L.divIcon({
    className: `icon-badge ${cls}`,
    html: symbol,
    iconSize: [28,28],
    iconAnchor: [14,14],
    popupAnchor: [0,-10],
    tooltipAnchor: [0,-16]
  });
}
const iconCity = makeDivIcon('⛩️', 'icon-city');
const iconWard = makeDivIcon('🗼', 'icon-ward');

// ================= UTILIDADES =================
function popupHTML(name, links) {
  return `
    <div style="min-width:180px">
      <strong>${name}</strong>
      <ul style="margin:8px 0 0 14px;padding:0;line-height:1.3">
        ${links.map(l => `<li><a href="${l.url}" target="_blank" rel="noopener">${l.title}</a></li>`).join('')}
      </ul>
    </div>`;
}

// ================== DATOS COMPLETOS ==================
const JAPAN_PLACES = [
  { name: 'Kioto', coord: [35.0116,135.7681], links: [
      { title: 'Guía Kioto', url: 'https://www.directoajapon.com/blog/que-ver-en-kioto-guia-definitiva-para-tu-viaje-a-la-antigua-capital-de-japon/1.html' },
      { title: 'Fushimi Inari', url: 'https://www.directoajapon.com/blog/que-ver-en-fushimi-inari/4.html' },
      { title: 'Excursión a Ōhara', url: 'https://www.directoajapon.com/blog/excursion-desde-kioto-que-ver-en-ohara/148.html' }
    ]
  },
  { name: 'Narai-juku', coord: [35.963, 137.894], links: [
    { title: 'Narai-juku', url: 'https://www.directoajapon.com/blog/narai-juku/300.html' }
  ] },
  { name: 'Yokohama', coord: [35.4437,139.6380], links: [
    { title: 'Guía de Yokohama', url: 'https://www.directoajapon.com/blog/guia-de-yokohama/243.html' }
  ] },
  { name: 'Shirakawa-go', coord: [36.2706,136.8980], links: [
    { title: 'Shirakawa-go', url: 'https://www.directoajapon.com/blog/que-ver-en-shirakawago/225.html' }
  ] },
  { name: 'Karuizawa', coord: [36.3489,138.6420], links: [
    { title: 'Karuizawa', url: 'https://www.directoajapon.com/blog/que-ver-y-hacer-en-karuizawa/207.html' }
  ] },
  { name: 'Okayama', coord: [34.6550,133.9195], links: [
    { title: 'Okayama', url: 'https://www.directoajapon.com/blog/que-ver-y-que-hacer-en-okayama/185.html' }
  ] },
  { name: 'Kurashiki', coord: [34.5833,133.7667], links: [
    { title: 'Kurashiki', url: 'https://www.directoajapon.com/blog/que-ver-y-hacer-en-kurashiki/189.html' }
  ] },
  { name: 'Fukuoka', coord: [33.5902,130.4017], links: [
    { title: 'Fukuoka', url: 'https://www.directoajapon.com/blog/que-ver-y-que-hacer-en-fukuoka/182.html' }
  ] },
  { name: 'Toyama', coord: [36.6953,137.2113], links: [
    { title: 'Toyama', url: 'https://www.directoajapon.com/blog/que-ver-y-hacer-en-toyama/181.html' }
  ] },
  { name: 'Hakone', coord: [35.2329,139.1064], links: [
    { title: 'Hakone', url: 'https://www.directoajapon.com/blog/que-ver-y-hacer-en-hakone/169.html' }
  ] },
  { name: 'Beppu', coord: [33.2796,131.4970], links: [
    { title: 'Beppu', url: 'https://www.directoajapon.com/blog/que-ver-y-que-hacer-en-beppu/166.html' }
  ] },
  { name: 'Fujinomiya', coord: [35.2210,138.6200], links: [
    { title: 'Fujinomiya', url: 'https://www.directoajapon.com/blog/que-ver-y-hacer-en-fujinomiya/165.html' }
  ] },
  { name: 'Sarugamori (Aomori)', coord: [40.8180,140.5150], links: [
    { title: 'Dunas Sarugamori', url: 'https://www.directoajapon.com/blog/las-misteriosas-dunas-de-arena-de-sarugamori/161.html' }
  ] },
  { name: 'Nagoya', coord: [35.1815,136.9066], links: [
    { title: 'Nagoya', url: 'https://www.directoajapon.com/blog/que-ver-en-nagoya/135.html' }
  ] },
  { name: 'Takayama', coord: [36.1460,137.2516], links: [
    { title: 'Takayama', url: 'https://www.directoajapon.com/blog/que-ver-en-takayama/136.html' }
  ] },
  { name: 'Jigokudani (Yamanouchi)', coord: [36.7325,138.4634], links: [
    { title: 'Jigokudani', url: 'https://www.directoajapon.com/blog/jigokudani-monkey-park_-el-parque-de-los-macacos/97.html' }
  ] },
  { name: 'Hiroshima', coord: [34.3853,132.4553], links: [
    { title: 'Hiroshima', url: 'https://www.directoajapon.com/blog/que-ver-en-hiroshima/125.html' }
  ] },
  { name: 'Himeji', coord: [34.8151,134.6853], links: [
    { title: 'Himeji', url: 'https://www.directoajapon.com/blog/que-ver-en-himeji/95.html' }
  ] },
  { name: 'Kobe', coord: [34.6901,135.1955], links: [
    { title: 'Kobe', url: 'https://www.directoajapon.com/blog/que-ver-en-kobe/92.html' }
  ] },
  { name: 'Aizu-Wakamatsu', coord: [37.4940,139.9290], links: [
    { title: 'Aizu-Wakamatsu', url: 'https://www.directoajapon.com/blog/que-ver-en-aizu-wakamatsu/86.html' }
  ] },
  { name: 'Kanazawa', coord: [36.5613,136.6562], links: [
    { title: 'Kanazawa', url: 'https://www.directoajapon.com/blog/que-ver-en-kanazawa/88.html' }
  ] },
  { name: 'Utsunomiya', coord: [36.5551,139.8828], links: [
    { title: 'Utsunomiya', url: 'https://www.directoajapon.com/blog/que-ver-en-utsunomiya/87.html' }
  ] },
  { name: 'Miyajima', coord: [34.2980,132.3190], links: [
    { title: 'Miyajima', url: 'https://www.directoajapon.com/blog/que-ver-en-miyajima/3.html' }
  ] },
  { name: 'Murakami (Niigata)', coord: [38.1766,139.2306], links: [
    { title: 'Murakami y Niigata', url: 'https://www.directoajapon.com/blog/regreso-a-japon-2019---dia-5-murakami_-shibata-y-niigata-ii/84.html' }
  ] },
  { name: 'Kitakata', coord: [37.6612,139.8565], links: [
    { title: 'Kitakata y Niigata', url: 'https://www.directoajapon.com/blog/regreso-a-japon-2019---dia-4-kitakata-y-niigata-i/81.html' }
  ] },
  { name: 'Sapporo', coord: [43.0618,141.3545], links: [
    { title: 'Sapporo', url: 'https://www.directoajapon.com/blog/que-ver-en-hokkaido-sapporo/77.html' }
  ] },
  { name: 'Hakodate', coord: [41.7687,140.7288], links: [
    { title: 'Hakodate', url: 'https://www.directoajapon.com/blog/que-ver-en-hokkaido-hakodate/76.html' }
  ] },
  { name: 'Shinshuku (Tokio)', coord: [35.6938,139.7034], links: [
    { title: 'Shinjuku', url: 'https://www.directoajapon.com/blog/que-ver-en-tokio-shinjuku/73.html' }
  ] },
  { name: 'Shibuya (Tokio)', coord: [35.6595,139.7005], links: [
    { title: 'Shibuya', url: 'https://www.directoajapon.com/blog/que-ver-en-tokio-shibuya/65.html' }
  ] },
  { name: 'Asakusa (Tokio)', coord: [35.7148,139.7967], links: [
    { title: 'Asakusa', url: 'https://www.directoajapon.com/blog/que-ver-en-tokio-asakusa/62.html' }
  ] },
  { name: 'Akihabara (Tokio)', coord: [35.6993,139.7731], links: [
    { title: 'Akihabara', url: 'https://www.directoajapon.com/blog/que-ver-y-que-hacer-en-akihabara/208.html' }
  ] },
  { name: 'Ikebukuro (Tokio)', coord: [35.7289,139.7101], links: [
    { title: 'Ikebukuro', url: 'https://www.directoajapon.com/blog/que-ver-en-tokio-ikebukuro/204.html' }
  ] },
  { name: 'Ueno (Tokio)', coord: [35.7138,139.7771], links: [
    { title: 'Ueno', url: 'https://www.directoajapon.com/blog/que-ver-en-tokio-ueno/195.html' }
  ] },
  { name: 'Ameyoko (Tokio)', coord: [35.7119,139.7740], links: [
    { title: 'Ameyoko', url: 'https://www.directoajapon.com/blog/que-ver-en-tokio-ameyoko/200.html' }
  ] },
  { name: 'Yotsugi (Tokio)', coord: [35.7390,139.8300], links: [
    { title: 'Yotsugi', url: 'https://www.directoajapon.com/blog/que-ver-en-tokio-yotsugi_-la-estacion-de-captain-tsubasa/82.html' }
  ] },
  { name: 'Odaiba (Tokio)', coord: [35.6250,139.7750], links: [
    { title: 'Odaiba', url: 'https://www.directoajapon.com/blog/odaiba_-la-isla-artificial-mas-turistica-de-tokio/256.html' }
  ] },
  { name: 'Mitaka (Tokio)', coord: [35.6830,139.5600], links: [
    { title: 'Mitaka', url: 'https://www.directoajapon.com/blog/mitaka_-mucho-mas-que-el-museo-ghibli/167.html' }
  ] },
  { name: 'Ginza (Tokio)', coord: [35.6717,139.7643], links: [
    { title: 'Ginza', url: 'https://www.directoajapon.com/blog/que-ver-en-tokio-ginza/172.html' }
  ] },
  { name: 'Hakone', coord: [35.2329,139.1064], links: [
    { title: 'Hakone', url: 'https://www.directoajapon.com/blog/que-ver-y-hacer-en-hakone/169.html' }
  ] },
];

// ============== INICIALIZAR MAPA ==============
const mapJ = L.map('leaf-japan',{scrollWheelZoom:false}).setView([36.2,137.8],5.0);
L.tileLayer('https://{s}.basemaps.cartocdn.com/voyager/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap & CARTO'}).addTo(mapJ);

const mapT = L.map('leaf-tokyo',{scrollWheelZoom:false}).setView([35.68,139.76],11);
L.tileLayer('https://{s}.basemaps.cartocdn.com/voyager/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap & CARTO'}).addTo(mapT);

// ============== AÑADIR MARCADORES ==============
const japanMarkers = [];
const tokyoMarkers = [];

JAPAN_PLACES.forEach(p=>{
  const m = L.marker(p.coord,{icon:iconCity});
  m.bindTooltip(p.name,{permanent:true, direction:'top', className:'city-label'});
  m.bindPopup(popupHTML(p.name,p.links));
  m.on('click', ()=>openInNewTab(p.links[0].url));
  m.addTo(mapJ);
  japanMarkers.push(m);
});

JAPAN_PLACES.forEach(p=>{
  const isTokyo = ['Shinjuku','Shibuya','Asakusa','Akihabara','Ikebukuro','Ueno','Ameyoko','Yotsugi','Odaiba','Mitaka','Ginza'].includes(p.name);
  if (isTokyo){
    const m2 = L.marker(p.coord,{icon:iconWard});
    m2.bindTooltip(p.name,{permanent:true,direction:'top',className:'ward-label'});
    m2.bindPopup(popupHTML(p.name,p.links));
    m2.on('click', ()=>openInNewTab(p.links[0].url));
    m2.addTo(mapT);
    tokyoMarkers.push(m2);
  }
});

// ============== AJUSTE VISTA ==============
if (japanMarkers.length){
  const fg = L.featureGroup(japanMarkers);
  mapJ.fitBounds(fg.getBounds().pad(0.15));
}
setTimeout(()=>{ mapJ.invalidateSize(); mapT.invalidateSize(); }, 200);

// ============== FILTROS ==============
function makeChip(label, key, active=true){
  const b = document.createElement('button');
  b.className = 'chip' + (active ? ' active':'');
  b.textContent = label;
  b.dataset.key = key;
  b.onclick = ()=>{
    b.classList.toggle('active');
    applyFilter();
  };
  return b;
}

document.addEventListener('DOMContentLoaded', ()=>{
  const cont = document.getElementById('filterRows');
  cont.appendChild(makeChip('Mostrar ciudades', 'cities', true));
  cont.appendChild(makeChip('Mostrar barrios (Tokio)', 'wards', true));
});

function applyFilter(){
  const showC = document.querySelector('.chip[data-key="cities"]').classList.contains('active');
  const showW = document.querySelector('.chip[data-key="wards"]').classList.contains('active');
  japanMarkers.forEach(m => showC ? m.addTo(mapJ) : mapJ.hasLayer(m) && mapJ.removeLayer(m));
  tokyoMarkers.forEach(m => showW ? m.addTo(mapT) : mapT.hasLayer(m) && mapT.removeLayer(m));
}

// ============== DRAWER BOTÓN ==============
document.getElementById('btnFilter').onclick = ()=>{
  const d = document.getElementById('drawer');
  const open = d.classList.toggle('open');
  document.getElementById('btnFilter').setAttribute('aria-expanded',open);
};
