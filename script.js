/* =============================================
   XPLOSIVEBIKE — JS COMPLETO v3
   ============================================= */

// ===== DATOS DE PRODUCTOS (enriquecidos) =====
const PRODUCTS = [
  {
    id:"1", name:"Missile Clásica", cat:"bicicleta", catLabel:"Ruta", price:2800000, img:"assets/Missile.jpg", badge:"HOT",
    desc:"Bicicleta de ruta de alto rendimiento, marco ultraligero y geometría agresiva para conquistar cualquier carretera.",
    rating:4.9, reviews:38, stock:4,
    specs:[ {icon:"⚖️", label:"Peso", val:"8.2 kg"}, {icon:"🔧", label:"Cambios", val:"Shimano 21v"}, {icon:"🔩", label:"Marco", val:"Aluminio 6061"}, {icon:"🛞", label:"Ruedas", val:'700C x 28"'} ],
    features:["Geometría agresiva Race", "Frenos de disco hidráulico", "Manillar drop bar ergonómico", "Compatible clipless"],
    envio:"Envío gratis a Cali", garantia:"1 año de garantía"
  },
  {
    id:"2", name:"Missile Azul", cat:"bicicleta", catLabel:"Ruta", price:2950000, img:"assets/Missile-Azul.jpg", badge:"NEW",
    desc:"Versión azul eléctrico del clásico Missile. Misma potencia, otro nivel de estilo en cada rodada.",
    rating:4.8, reviews:21, stock:6,
    specs:[ {icon:"⚖️", label:"Peso", val:"8.4 kg"}, {icon:"🔧", label:"Cambios", val:"Shimano 21v"}, {icon:"🔩", label:"Marco", val:"Aluminio 6061"}, {icon:"🎨", label:"Color", val:"Azul Eléctrico"} ],
    features:["Edición color exclusiva", "Frenos de disco mecánico", "Horquilla de carbono", "Llantas doble pared"],
    envio:"Envío gratis a Cali", garantia:"1 año de garantía"
  },
  {
    id:"3", name:"Missile Gris", cat:"bicicleta", catLabel:"Ruta", price:2900000, img:"assets/Missile-Gris.jpg",
    desc:"Acabado gris carbono, sofisticado y discreto. Componentes premium para el ciclista que exige lo mejor.",
    rating:4.7, reviews:15, stock:8,
    specs:[ {icon:"⚖️", label:"Peso", val:"8.3 kg"}, {icon:"🔧", label:"Cambios", val:"Shimano 21v"}, {icon:"🔩", label:"Marco", val:"Aluminio 6061"}, {icon:"🎨", label:"Acabado", val:"Mate Gris"} ],
    features:["Acabado mate premium", "Frenos de disco mecánico", "Manillar aluminio drop", "Cassette 8 velocidades"],
    envio:"Envío gratis a Cali", garantia:"1 año de garantía"
  },
  {
    id:"4", name:"Missile Oscura", cat:"bicicleta", catLabel:"Ruta", price:3100000, img:"assets/missile-Oscura.jpg", badge:"PREMIUM",
    desc:"Edición oscura total. Marco negro mate con detalles cromados, la más intimidante de la línea Missile.",
    rating:5.0, reviews:29, stock:3,
    specs:[ {icon:"⚖️", label:"Peso", val:"8.1 kg"}, {icon:"🔧", label:"Cambios", val:"Shimano 105"}, {icon:"🔩", label:"Marco", val:"Aluminio 7005"}, {icon:"✨", label:"Detalles", val:"Cromado"} ],
    features:["Edición limitada negra mate", "Shimano 105 profesional", "Horquilla carbono integrada", "Full-black stealth build"],
    envio:"Envío gratis a Cali · Prioritario", garantia:"2 años de garantía"
  },
  {
    id:"5", name:"Asslong MTB", cat:"bicicleta", catLabel:"MTB", price:3400000, img:"assets/Asslong.jpg", badge:"HOT",
    desc:"MTB de doble suspensión para los terrenos más extremos. Potencia y control en cada bajada.",
    rating:4.9, reviews:44, stock:5,
    specs:[ {icon:"⚖️", label:"Peso", val:"13.5 kg"}, {icon:"🔧", label:"Cambios", val:"Shimano 24v"}, {icon:"🌿", label:"Suspensión", val:"Doble 100mm"}, {icon:"🛞", label:"Ruedas", val:'29" MTB'} ],
    features:["Doble suspensión 100mm", "Frenos hidráulicos 4 pistones", "Neumáticos MTB tubeless ready", "Geometría enduro"],
    envio:"Envío gratis a Cali", garantia:"1 año de garantía"
  },
  {
    id:"6", name:"GW Lighting", cat:"bicicleta", catLabel:"Urbana", price:1850000, img:"assets/Gwlighting.jpg",
    desc:"Liviana y ágil para la ciudad. Ideal para dominar el tráfico de Cali con estilo y velocidad.",
    rating:4.6, reviews:33, stock:10,
    specs:[ {icon:"⚖️", label:"Peso", val:"10.2 kg"}, {icon:"🔧", label:"Cambios", val:"Shimano 7v"}, {icon:"🔩", label:"Marco", val:"Hi-Ten Steel"}, {icon:"🏙️", label:"Uso", val:"Urbano"} ],
    features:["Luces LED integradas", "Parrilla trasera incluida", "Guardabarros de serie", "Ideal commuter diario"],
    envio:"Envío gratis a Cali", garantia:"1 año de garantía"
  },
  {
    id:"7", name:"Princess Blue", cat:"bicicleta", catLabel:"Femenina", price:980000, img:"assets/Princess-Blue.jpg", badge:"NUEVO",
    desc:"Diseñada para ella. Marco elegante azul pastel con accesorios femeninos. Comodidad y estilo en cada pedalada.",
    rating:4.8, reviews:19, stock:7,
    specs:[ {icon:"⚖️", label:"Peso", val:"11.8 kg"}, {icon:"🔧", label:"Cambios", val:"Shimano 7v"}, {icon:"🔩", label:"Marco", val:"Step-through"}, {icon:"💜", label:"Accesorios", val:"Femenino"} ],
    features:["Marco step-through cómodo", "Sillín anatómico mujer", "Canasta delantera incluida", "Timbre y reflectores"],
    envio:"Envío gratis a Cali", garantia:"1 año de garantía"
  },
  {
    id:"8", name:"Cicla Infantil #1", cat:"niños", catLabel:"Niños", price:420000, img:"assets/cicla1.jpg",
    desc:"El regalo perfecto. Marco resistente con ruedas de apoyo para que los pequeños aprendan seguros y felices.",
    rating:4.9, reviews:52, stock:12,
    specs:[ {icon:"📏", label:"Talla", val:'Aro 16"'}, {icon:"🏋️", label:"Peso máx", val:"40 kg"}, {icon:"👶", label:"Edad", val:"4-7 años"}, {icon:"🛡️", label:"Seguridad", val:"Rodachines"} ],
    features:["Ruedas de apoyo removibles", "Freno de mano trasero", "Manillar acolchado", "Colores vibrantes"],
    envio:"Envío gratis a Cali", garantia:"6 meses de garantía"
  },
  {
    id:"9", name:"Cicla Infantil #2", cat:"niños", catLabel:"Niños", price:390000, img:"assets/cicla2.jpg",
    desc:"Colores vibrantes y estructura segura. Ideal para niños de 4 a 7 años que quieren explorar el mundo sobre ruedas.",
    rating:4.7, reviews:27, stock:9,
    specs:[ {icon:"📏", label:"Talla", val:'Aro 16"'}, {icon:"🏋️", label:"Peso máx", val:"40 kg"}, {icon:"👶", label:"Edad", val:"4-7 años"}, {icon:"🎨", label:"Color", val:"Multicolor"} ],
    features:["Diseño llamativo multicolor", "Ruedas de apoyo incluidas", "Timbre y reflectores", "Acero resistente"],
    envio:"Envío gratis a Cali", garantia:"6 meses de garantía"
  },
  {
    id:"10", name:"Cicla Infantil #3", cat:"niños", catLabel:"Niños", price:410000, img:"assets/cicla3.jpg",
    desc:"Diseño moderno con frenos seguros y manillar ajustable. Crece con tu hijo y sus aventuras.",
    rating:4.8, reviews:18, stock:8,
    specs:[ {icon:"📏", label:"Talla", val:'Aro 20"'}, {icon:"🏋️", label:"Peso máx", val:"50 kg"}, {icon:"👦", label:"Edad", val:"6-10 años"}, {icon:"🔧", label:"Ajuste", val:"Manillar regulable"} ],
    features:["Manillar ajustable en altura", "Doble freno de mano", "Sillín regulable", "Neumáticos antideslizantes"],
    envio:"Envío gratis a Cali", garantia:"6 meses de garantía"
  },
  {
    id:"11", name:"Cicla Infantil #4", cat:"niños", catLabel:"Niños", price:450000, img:"assets/cicla4.jpg", badge:"NEW",
    desc:"La más completa de la línea infantil. Con luces LED, canasta y ruedas de apoyo desmontables.",
    rating:5.0, reviews:11, stock:6,
    specs:[ {icon:"📏", label:"Talla", val:'Aro 16"'}, {icon:"💡", label:"Luces", val:"LED frontal"}, {icon:"🧺", label:"Extra", val:"Canasta"}, {icon:"👶", label:"Edad", val:"4-8 años"} ],
    features:["Luces LED integradas", "Canasta delantera", "Ruedas de apoyo desmontables", "La más premium del catálogo"],
    envio:"Envío gratis a Cali", garantia:"6 meses de garantía"
  },
  {
    id:"12", name:"Casco Fluo", cat:"casco", catLabel:"Casco", price:180000, img:"assets/casco1.jpg", badge:"HOT",
    desc:"Alta visibilidad en ruta. Ventilación optimizada y ajuste rápido para máxima comodidad y seguridad.",
    rating:4.8, reviews:61, stock:15,
    specs:[ {icon:"⚖️", label:"Peso", val:"280g"}, {icon:"🌬️", label:"Ventilación", val:"18 canales"}, {icon:"🔒", label:"Ajuste", val:"Dial fit"}, {icon:"📐", label:"Tallas", val:"S / M / L"} ],
    features:["18 canales de ventilación", "Sistema dial fit rápido", "Certificación CE EN1078", "Visera desmontable"],
    envio:"Envío gratis a Cali", garantia:"1 año de garantía"
  },
  {
    id:"13", name:"Casco Blanco Pro", cat:"casco", catLabel:"Casco", price:195000, img:"assets/casco2.jpg",
    desc:"Diseño aerodinámico certificado. Carcasa policarbonato con EPS de alta densidad para máxima protección.",
    rating:4.7, reviews:34, stock:11,
    specs:[ {icon:"⚖️", label:"Peso", val:"265g"}, {icon:"🛡️", label:"Carcasa", val:"Policarbonato"}, {icon:"🔒", label:"Ajuste", val:"Ratchet system"}, {icon:"📐", label:"Tallas", val:"M / L / XL"} ],
    features:["Carcasa policarbonato duro", "EPS alta densidad interior", "Sistema ratchet preciso", "Forro lavable"],
    envio:"Envío gratis a Cali", garantia:"1 año de garantía"
  },
  {
    id:"14", name:"Casco Aqua", cat:"casco", catLabel:"Casco", price:170000, img:"assets/casco3.jpg",
    desc:"Color azul aqua vibrante. Ajuste micrométrico y visera desmontable para sol y lluvia.",
    rating:4.6, reviews:22, stock:9,
    specs:[ {icon:"⚖️", label:"Peso", val:"295g"}, {icon:"🌊", label:"Color", val:"Aqua Blue"}, {icon:"🔒", label:"Ajuste", val:"Micrométrico"}, {icon:"☀️", label:"Visera", val:"Desmontable"} ],
    features:["Ajuste micrométrico fino", "Visera anti-UV incluida", "Color exclusivo aqua", "Certificado CPSC"],
    envio:"Envío gratis a Cali", garantia:"1 año de garantía"
  },
  {
    id:"15", name:"Casco Iridiscente", cat:"casco", catLabel:"Casco", price:220000, img:"assets/casco4.jpg", badge:"PREMIUM",
    desc:"Acabado holográfico que cambia de color según la luz. El casco más llamativo de la rodada.",
    rating:5.0, reviews:47, stock:5,
    specs:[ {icon:"⚖️", label:"Peso", val:"270g"}, {icon:"🌈", label:"Acabado", val:"Holográfico"}, {icon:"🔒", label:"Ajuste", val:"Dial fit Pro"}, {icon:"📐", label:"Tallas", val:"S / M / L"} ],
    features:["Acabado iridiscente único", "Cambia de color con la luz", "Dial fit profesional", "Edición especial limitada"],
    envio:"Envío gratis a Cali · Prioritario", garantia:"2 años de garantía"
  },
  {
    id:"16", name:"Casco Aero Negro", cat:"casco", catLabel:"Casco", price:210000, img:"assets/casco5.jpg",
    desc:"Perfil bajo aerodinámico en negro mate. Pensado para ciclistas de ruta que van a fondo.",
    rating:4.9, reviews:39, stock:7,
    specs:[ {icon:"⚖️", label:"Peso", val:"255g"}, {icon:"💨", label:"Perfil", val:"Aerodinámico"}, {icon:"🔒", label:"Ajuste", val:"Dial fit"}, {icon:"🏆", label:"Uso", val:"Competencia"} ],
    features:["Perfil aero de competencia", "El más ligero del catálogo", "Acabado negro mate stealth", "Para velocidades altas"],
    envio:"Envío gratis a Cali", garantia:"1 año de garantía"
  },
  {
    id:"17", name:"Casco Grafito", cat:"casco", catLabel:"Casco", price:185000, img:"assets/casco6.jpg",
    desc:"Elegancia sobria en gris grafito. Ventilación trasera ampliada y forro lavable anti-sudor.",
    rating:4.7, reviews:28, stock:13,
    specs:[ {icon:"⚖️", label:"Peso", val:"285g"}, {icon:"🌬️", label:"Ventilación", val:"Trasera amplia"}, {icon:"🧼", label:"Forro", val:"Lavable"}, {icon:"🎨", label:"Color", val:"Gris Grafito"} ],
    features:["Ventilación trasera XL", "Forro anti-sudor lavable", "Color grafito elegante", "Uso mixto ruta/urbano"],
    envio:"Envío gratis a Cali", garantia:"1 año de garantía"
  },
  {
    id:"18", name:"Kit Esencial", cat:"accesorio", catLabel:"Accesorio", price:85000, img:"assets/Accesorio1.jpg",
    desc:"El kit que todo ciclista necesita. Incluye herramientas básicas para salir a rodar sin preocupaciones.",
    rating:4.6, reviews:55, stock:20,
    specs:[ {icon:"🔧", label:"Piezas", val:"12 herramientas"}, {icon:"💼", label:"Bolsa", val:"Sillín incluida"}, {icon:"⚖️", label:"Peso total", val:"320g"}, {icon:"🛠️", label:"Marca", val:"Rockbros"} ],
    features:["12 herramientas esenciales", "Bolsa de sillín compacta", "Llaves allen múltiples", "Palancas desmontaje"],
    envio:"Envío gratis a Cali", garantia:"6 meses de garantía"
  },
  {
    id:"19", name:"Guardabarros Carbono", cat:"accesorio", catLabel:"Accesorio", price:120000, img:"assets/Accesorio2.jpg",
    desc:"Guardabarros en fibra de carbono ultraligero. Protege tu bici y tu ropa sin sumar peso.",
    rating:4.5, reviews:17, stock:14,
    specs:[ {icon:"⚖️", label:"Peso", val:"85g"}, {icon:"🔩", label:"Material", val:"Carbono"}, {icon:"📏", label:"Compatible", val:'26" / 700C'}, {icon:"🛠️", label:"Montaje", val:"Sin herramienta"} ],
    features:["Fibra de carbono real", "Ultra ligero 85 gramos", "Montaje rápido sin herramienta", "Compatible múltiples ruedas"],
    envio:"Envío gratis a Cali", garantia:"6 meses de garantía"
  },
  {
    id:"20", name:"Cámara de Acción", cat:"accesorio", catLabel:"Accesorio", price:340000, img:"assets/Accesorio3.jpg", badge:"NEW",
    desc:"Graba cada rodada en HD. Resistente al agua, con soporte para manillar incluido. No pierdas ningún momento.",
    rating:4.8, reviews:31, stock:8,
    specs:[ {icon:"📹", label:"Resolución", val:"4K 30fps"}, {icon:"💧", label:"Protección", val:"IP68"}, {icon:"🔋", label:"Batería", val:"90 minutos"}, {icon:"📐", label:"Ángulo", val:"170°"} ],
    features:["Video 4K ultra HD", "Resistente al agua IP68", "Soporte manillar incluido", "WiFi para edición"],
    envio:"Envío gratis a Cali", garantia:"1 año de garantía"
  },
  {
    id:"21", name:"Kit Seguridad", cat:"accesorio", catLabel:"Accesorio", price:95000, img:"assets/Accesorio4.jpg",
    desc:"Chaleco reflectivo + luces LED delanteras y traseras. Sé visible de noche y llega seguro a casa.",
    rating:4.7, reviews:43, stock:18,
    specs:[ {icon:"💡", label:"Luces", val:"LED 100 lm"}, {icon:"🦺", label:"Chaleco", val:"Reflectivo 360°"}, {icon:"🔋", label:"Batería", val:"USB recargable"}, {icon:"⚡", label:"Modos", val:"3 modos luz"} ],
    features:["Visibilidad 360° total", "Luces LED recargables USB", "3 modos: fijo/flash/pulse", "Chaleco talla única"],
    envio:"Envío gratis a Cali", garantia:"6 meses de garantía"
  },
  {
    id:"22", name:"Cadena Reforzada", cat:"accesorio", catLabel:"Accesorio", price:75000, img:"assets/cadena.jpg",
    desc:"Cadena antirobo de acero templado con llave de seguridad. Deja tu bici tranquilo donde sea.",
    rating:4.6, reviews:66, stock:25,
    specs:[ {icon:"📏", label:"Longitud", val:"100 cm"}, {icon:"🔩", label:"Material", val:"Acero templado"}, {icon:"🔑", label:"Llaves", val:"2 llaves"}, {icon:"⚖️", label:"Peso", val:"680g"} ],
    features:["Acero templado anti-corte", "2 llaves de seguridad", "Funda protectora incluida", "Resistente a corte manual"],
    envio:"Envío gratis a Cali", garantia:"6 meses de garantía"
  },
];

function fmt(n) { return '$' + n.toLocaleString('es-CO'); }
const isMobile = () => window.innerWidth <= 768;

function starRating(r) {
  const full = Math.floor(r), half = r % 1 >= 0.5;
  return Array.from({length:5}, (_,i) =>
    i < full ? '★' : (i === full && half ? '½' : '☆')
  ).join('');
}

function stockBadge(s) {
  if (s <= 3) return `<span class="stock-badge danger">⚠ Solo ${s} disponibles</span>`;
  if (s <= 8) return `<span class="stock-badge warn">🔥 Últimas unidades</span>`;
  return `<span class="stock-badge ok">✓ En stock</span>`;
}

// ===== RENDER PRODUCTOS =====
function renderProducts(list) {
  const grid = document.getElementById('productosGrid');
  grid.innerHTML = list.map(p => `
    <article class="prod-card reveal" data-cat="${p.cat}" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}" data-img="${p.img}" data-desc="${p.desc}" data-catlabel="${p.catLabel}">
      <div class="card-inner">

        <!-- FRENTE -->
        <div class="card-front">
          <div class="prod-img-wrap">
            <img src="${p.img}" alt="${p.name}" loading="lazy"/>
            ${p.badge ? `<div class="prod-badge${p.badge==='HOT'?' hot':p.badge==='PREMIUM'?' premium':''}">${p.badge}</div>` : ''}
            <div class="prod-img-overlay">
              <button class="eye-btn" aria-label="Vista rápida">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                Vista rápida
              </button>
            </div>
          </div>
          <div class="prod-info">
            <span class="prod-cat">${p.catLabel}</span>
            <h3>${p.name}</h3>
            <div class="prod-rating-row">
              <span class="stars">${starRating(p.rating)}</span>
              <span class="rating-num">${p.rating}</span>
              <span class="rating-count">(${p.reviews})</span>
            </div>
            <p class="prod-desc">${p.desc}</p>
            <div class="prod-price-row">
              <div class="prod-price">${fmt(p.price)}</div>
              <div class="flip-hint">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 4v6h6"/><path d="M3.51 15a9 9 0 1 0 .49-3.96"/></svg>
                Ver detalle
              </div>
            </div>
          </div>
        </div>

        <!-- REVERSO (360°) -->
        <div class="card-back">
          <div class="card-back-header">
            <div>
              <span class="prod-cat">${p.catLabel}</span>
              <h3>${p.name}</h3>
              <div class="back-rating">
                <span class="stars small">${starRating(p.rating)}</span>
                <span class="rating-num small">${p.rating} · ${p.reviews} reseñas</span>
              </div>
            </div>
            <div class="back-price-wrap">
              <div class="back-price">${fmt(p.price)}</div>
              ${stockBadge(p.stock)}
            </div>
          </div>

          <div class="back-specs-grid">
            ${p.specs.map(s => `
              <div class="spec-item">
                <span class="spec-icon">${s.icon}</span>
                <div>
                  <span class="spec-label">${s.label}</span>
                  <span class="spec-val">${s.val}</span>
                </div>
              </div>
            `).join('')}
          </div>

          <div class="back-features">
            ${p.features.map(f => `<span class="feature-tag">✓ ${f}</span>`).join('')}
          </div>

          <div class="back-meta">
            <span class="meta-item">🚚 ${p.envio}</span>
            <span class="meta-item">🛡 ${p.garantia}</span>
          </div>

          <div class="back-actions">
            <button class="quick-add" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}" data-img="${p.img}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              AÑADIR AL CARRITO
            </button>
            <a href="https://wa.me/573136988660?text=Hola,%20me%20interesa%20el%20${encodeURIComponent(p.name)}" target="_blank" class="back-wa-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            </a>
          </div>
        </div>

      </div>
      <div class="prod-glow"></div>
    </article>
  `).join('');

  bindProductEvents();
  observeReveal();
}

renderProducts(PRODUCTS);

// ===== CURSOR =====
const cursor = document.getElementById('cursor');
const trail = document.getElementById('cursorTrail');
let mx = 0, my = 0, tx = 0, ty = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cursor.style.left = mx+'px'; cursor.style.top = my+'px'; });
(function animTrail() { tx += (mx-tx)*.12; ty += (my-ty)*.12; trail.style.left = tx+'px'; trail.style.top = ty+'px'; requestAnimationFrame(animTrail); })();

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', scrollY > 60), { passive: true });

// ===== HAMBURGER / MENÚ FULLSCREEN =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

function openMenu() {
  hamburger.classList.add('active');
  mobileMenu.classList.add('open');
  document.body.classList.add('menu-open');
}
function closeMenu() {
  hamburger.classList.remove('active');
  mobileMenu.classList.remove('open');
  document.body.classList.remove('menu-open');
}

hamburger.addEventListener('click', () => mobileMenu.classList.contains('open') ? closeMenu() : openMenu());
mobileMenu.querySelectorAll('.mm-link').forEach(l => l.addEventListener('click', closeMenu));

// ===== BÚSQUEDA EN TIEMPO REAL =====
const searchToggle = document.getElementById('searchToggle');
const searchBarWrap = document.getElementById('searchBarWrap');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const searchClear = document.getElementById('searchClear');
const mbnSearchBtn = document.getElementById('mbnSearchBtn');

function openSearch() {
  searchBarWrap.classList.add('open');
  setTimeout(() => searchInput.focus(), 300);
  closeMenu();
}
function closeSearch() {
  searchBarWrap.classList.remove('open');
  searchInput.value = '';
  searchResults.innerHTML = '';
}

searchToggle?.addEventListener('click', openSearch);
mbnSearchBtn?.addEventListener('click', openSearch);
searchClear.addEventListener('click', closeSearch);

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSearch(); });

searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) { searchResults.innerHTML = ''; return; }
  const found = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.catLabel.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
  if (!found.length) {
    searchResults.innerHTML = `<p class="search-no-results">Sin resultados para "${searchInput.value}"</p>`;
    return;
  }
  searchResults.innerHTML = found.map(p => `
    <div class="search-result-item" data-id="${p.id}">
      <img src="${p.img}" alt="${p.name}" loading="lazy"/>
      <div class="sri-info">
        <div class="sri-name">${p.name}</div>
        <div class="sri-price">${fmt(p.price)}</div>
      </div>
    </div>
  `).join('');
  searchResults.querySelectorAll('.search-result-item').forEach(el => {
    el.addEventListener('click', () => {
      const prod = PRODUCTS.find(p => p.id === el.dataset.id);
      if (prod) { closeSearch(); openQuickView(prod); }
    });
  });
});

// ===== 3D FLIP CARDS =====
function bindProductEvents() {
  // Flip al click en la card (desktop)
  document.querySelectorAll('.prod-card').forEach(card => {
    card.addEventListener('click', e => {
      if (isMobile()) return; // En móvil abrir vista rápida directamente
      if (e.target.closest('.quick-add') || e.target.closest('.eye-btn')) return;
      // Cerrar otras cards
      document.querySelectorAll('.prod-card.flipped').forEach(c => { if (c !== card) c.classList.remove('flipped'); });
      card.classList.toggle('flipped');
    });
  });

  // Cerrar flip al click afuera
  document.addEventListener('click', e => {
    if (!e.target.closest('.prod-card')) {
      document.querySelectorAll('.prod-card.flipped').forEach(c => c.classList.remove('flipped'));
    }
  });

  // Botón ojo → Vista rápida
  document.querySelectorAll('.eye-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const card = btn.closest('.prod-card');
      const prod = PRODUCTS.find(p => p.id === card.dataset.id);
      if (prod) openQuickView(prod);
    });
  });

  // Tap en móvil → Vista rápida
  document.querySelectorAll('.prod-card').forEach(card => {
    card.addEventListener('click', e => {
      if (!isMobile()) return;
      if (e.target.closest('.quick-add') || e.target.closest('.eye-btn')) return;
      const prod = PRODUCTS.find(p => p.id === card.dataset.id);
      if (prod) openQuickView(prod);
    });
  });

  // Quick add buttons (en card-back)
  document.querySelectorAll('.quick-add').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      addToCart(btn.dataset.id, btn.dataset.name, btn.dataset.price, btn.dataset.img);
      document.querySelectorAll('.prod-card.flipped').forEach(c => c.classList.remove('flipped'));
    });
  });
}

// ===== VISTA RÁPIDA =====
const quickviewOverlay = document.getElementById('quickviewOverlay');
let currentQVProduct = null;

function openQuickView(prod) {
  currentQVProduct = prod;
  document.getElementById('qvImg').src = prod.img;
  document.getElementById('qvCat').textContent = prod.catLabel;
  document.getElementById('qvName').textContent = prod.name;
  document.getElementById('qvDesc').textContent = prod.desc;
  document.getElementById('qvPrice').textContent = fmt(prod.price);
  document.getElementById('qvStars').textContent = starRating(prod.rating);
  document.getElementById('qvReviews').textContent = `${prod.rating} · ${prod.reviews} reseñas`;

  // Stock en quick view
  const stockEl = document.getElementById('qvStock');
  if (prod.stock <= 3) stockEl.innerHTML = `<span class="stock-badge danger">⚠ Solo ${prod.stock} disponibles</span>`;
  else if (prod.stock <= 8) stockEl.innerHTML = `<span class="stock-badge warn">🔥 Últimas unidades</span>`;
  else stockEl.innerHTML = `<span class="stock-badge ok">✓ En stock</span>`;

  // Specs
  const specsEl = document.getElementById('qvSpecs');
  specsEl.innerHTML = prod.specs.map(s => `
    <div class="qv-spec">
      <span class="qv-spec-label">${s.icon} ${s.label}</span>
      <span class="qv-spec-val">${s.val}</span>
    </div>`).join('');

  // Features
  const featEl = document.getElementById('qvFeatures');
  featEl.innerHTML = prod.features.map(f => `<span class="qv-feat">✓ ${f}</span>`).join('');

  quickviewOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeQuickView() {
  quickviewOverlay.classList.remove('active');
  document.body.style.overflow = '';
  currentQVProduct = null;
}

document.getElementById('qvClose').addEventListener('click', closeQuickView);
quickviewOverlay.addEventListener('click', e => { if (e.target === quickviewOverlay) closeQuickView(); });

document.getElementById('qvAdd').addEventListener('click', () => {
  if (!currentQVProduct) return;
  addToCart(currentQVProduct.id, currentQVProduct.name, currentQVProduct.price, currentQVProduct.img);
  closeQuickView();
});

// ===== CARRITO =====
let cart = JSON.parse(localStorage.getItem('xplosive_cart') || '[]');
function saveCart() { localStorage.setItem('xplosive_cart', JSON.stringify(cart)); }
function getTotal() { return cart.reduce((a, i) => a + i.price * i.qty, 0); }

function updateCartUI() {
  const count = cart.reduce((a, i) => a + i.qty, 0);
  const countEl = document.getElementById('cartCount');
  countEl.textContent = count;
  countEl.classList.toggle('visible', count > 0);

  const items = document.getElementById('cartItems');
  const empty = document.getElementById('cartEmpty');
  const footer = document.getElementById('cartFooter');

  if (!cart.length) {
    empty.style.display = 'flex'; footer.style.display = 'none';
    items.querySelectorAll('.cart-item').forEach(el => el.remove());
    return;
  }
  empty.style.display = 'none'; footer.style.display = 'flex';
  items.querySelectorAll('.cart-item').forEach(el => el.remove());

  cart.forEach(item => {
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <img src="${item.img}" alt="${item.name}"/>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${fmt(item.price)}</div>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn" data-action="dec" data-id="${item.id}">−</button>
        <span class="qty-val">${item.qty}</span>
        <button class="qty-btn" data-action="inc" data-id="${item.id}">+</button>
        <button class="remove-btn" data-action="remove" data-id="${item.id}">✕</button>
      </div>`;
    items.appendChild(el);
  });
  document.getElementById('totalAmount').textContent = fmt(getTotal());
}

document.getElementById('cartItems').addEventListener('click', e => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const { id, action } = btn.dataset;
  const item = cart.find(i => i.id === id);
  if (!item) return;
  if (action === 'inc') item.qty++;
  else if (action === 'dec') { item.qty--; if (item.qty <= 0) cart = cart.filter(i => i.id !== id); }
  else if (action === 'remove') cart = cart.filter(i => i.id !== id);
  saveCart(); updateCartUI();
});

function addToCart(id, name, price, img) {
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty++;
  else cart.push({ id, name, price: parseInt(price), img, qty: 1 });
  saveCart(); updateCartUI();
  const btn = document.getElementById('cartToggle');
  btn.classList.remove('bounce'); void btn.offsetWidth; btn.classList.add('bounce');
  showToast('✓ ' + name.split(' ').slice(0, 3).join(' '));
}

function showToast(msg) {
  const el = document.createElement('div');
  el.textContent = msg;
  Object.assign(el.style, {
    position: 'fixed', bottom: isMobile() ? '90px' : '2rem', left: '50%',
    transform: 'translateX(-50%) translateY(0)', background: 'var(--yellow)', color: '#000',
    fontFamily: 'var(--font-display)', fontSize: '1rem', letterSpacing: '.08em',
    padding: '.7rem 1.5rem', borderRadius: '6px', zIndex: '6000', pointerEvents: 'none',
    boxShadow: '0 8px 30px rgba(245,200,0,.5)', transition: 'all 1s cubic-bezier(0.23,1,0.32,1)'
  });
  document.body.appendChild(el);
  requestAnimationFrame(() => { el.style.transform = 'translateX(-50%) translateY(-20px)'; el.style.opacity = '0'; });
  setTimeout(() => el.remove(), 1100);
}

// Abrir/cerrar carrito
const cartPanel = document.getElementById('cartPanel');
const cartOverlay = document.getElementById('cartOverlay');

function openCart() { cartPanel.classList.add('open'); cartOverlay.classList.add('active'); document.body.style.overflow = 'hidden'; }
function closeCart() { cartPanel.classList.remove('open'); cartOverlay.classList.remove('active'); document.body.style.overflow = ''; }

document.getElementById('cartToggle').addEventListener('click', openCart);
document.getElementById('mbnCart')?.addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// ===== PAGO =====
const paymentOverlay = document.getElementById('paymentOverlay');

function openPayment() {
  buildOrderSummary();
  paymentOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  closeCart();
}
function closePayment() { paymentOverlay.classList.remove('active'); document.body.style.overflow = ''; }

function buildOrderSummary() {
  const s = document.getElementById('orderSummary');
  s.innerHTML = cart.map(i => `<div class="summary-line"><span>${i.name} x${i.qty}</span><span>${fmt(i.price * i.qty)}</span></div>`).join('')
    + `<div class="summary-total"><span>TOTAL</span><span>${fmt(getTotal())}</span></div>`;
}

document.getElementById('checkoutBtn').addEventListener('click', openPayment);
document.getElementById('modalClose').addEventListener('click', closePayment);
paymentOverlay.addEventListener('click', e => { if (e.target === paymentOverlay) closePayment(); });

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
    document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
  });
});

document.getElementById('btnNext').addEventListener('click', () => {
  document.querySelectorAll('.tab-btn').forEach((b, i) => b.classList.toggle('active', i === 1));
  document.querySelectorAll('.tab-content').forEach((tc, i) => tc.classList.toggle('active', i === 1));
  buildOrderSummary();
});

document.querySelectorAll('.pay-method').forEach(m => {
  m.addEventListener('click', () => {
    document.querySelectorAll('.pay-method').forEach(x => x.classList.remove('active'));
    m.classList.add('active');
    document.querySelectorAll('.payment-form-section').forEach(f => f.style.display = 'none');
    const target = document.getElementById(m.dataset.method + '-form');
    if (target) target.style.display = 'block';
  });
});

const cardNum = document.getElementById('cardNum');
if (cardNum) cardNum.addEventListener('input', e => {
  let v = e.target.value.replace(/\D/g, '').slice(0, 16);
  e.target.value = v.replace(/(.{4})/g, '$1 ').trim();
});

document.getElementById('btnPay').addEventListener('click', () => {
  const btn = document.getElementById('btnPay');
  btn.textContent = '⚡ PROCESANDO...'; btn.style.opacity = '.7'; btn.disabled = true;
  setTimeout(() => {
    closePayment(); cart = []; saveCart(); updateCartUI();
    document.getElementById('successOverlay').classList.add('active');
    btn.textContent = 'CONFIRMAR PAGO ⚡'; btn.style.opacity = '1'; btn.disabled = false;
  }, 2000);
});
document.getElementById('successClose').addEventListener('click', () => {
  document.getElementById('successOverlay').classList.remove('active');
});

// ===== FILTROS =====
document.querySelectorAll('.filtro-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    const cards = document.querySelectorAll('.prod-card');
    cards.forEach((card, i) => {
      const match = filter === 'todos' || card.dataset.cat === filter;
      card.classList.remove('filter-in', 'filter-out');
      if (match) {
        card.style.display = '';
        setTimeout(() => card.classList.add('filter-in'), i * 35);
      } else {
        card.classList.add('filter-out');
        setTimeout(() => { card.style.display = 'none'; card.classList.remove('filter-out'); }, 300);
      }
    });
  });
});

// Filtro desde categorías
document.querySelectorAll('.cat-card[data-filter]').forEach(card => {
  card.addEventListener('click', () => {
    const filter = card.dataset.filter;
    const section = document.getElementById('productos');
    section.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      const btn = document.querySelector(`.filtro-btn[data-filter="${filter}"]`);
      if (btn) btn.click();
    }, 600);
  });
});

// ===== SCROLL REVEAL =====
function observeReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const siblings = Array.from(entry.target.parentNode?.children || []);
        const delay = siblings.indexOf(entry.target) * 60;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

// Reveal para secciones estáticas
document.querySelectorAll('.cat-card, .section-header, .banner-content, .contact-left, .contact-right').forEach(el => {
  el.classList.add('reveal');
});
observeReveal();

// ===== PARALLAX GEAR =====
const heroGear = document.querySelector('.hero-gear');
window.addEventListener('scroll', () => {
  if (heroGear && scrollY < innerHeight) heroGear.style.transform = `rotate(${scrollY * 0.1}deg)`;
}, { passive: true });

// ===== MAGNETIC BUTTON =====
document.querySelectorAll('.magnetic').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r = btn.getBoundingClientRect();
    btn.style.transform = `translate(${(e.clientX - r.left - r.width/2) * .15}px, ${(e.clientY - r.top - r.height/2) * .25}px)`;
  });
  btn.addEventListener('mouseleave', () => btn.style.transform = '');
});

// ===== GLITCH LOGO =====
const logoX = document.querySelector('.logo-x');
if (logoX) {
  setInterval(() => {
    logoX.style.textShadow = `${(Math.random()*6-3).toFixed(1)}px ${(Math.random()*6-3).toFixed(1)}px 0 rgba(255,50,50,.7), ${(Math.random()*6-3).toFixed(1)}px ${(Math.random()*6-3).toFixed(1)}px 0 rgba(50,255,50,.7)`;
    setTimeout(() => logoX.style.textShadow = '', 100);
  }, 3000);
}

// ===== TICKER PAUSE =====
const ticker = document.querySelector('.ticker');
if (ticker) {
  ticker.addEventListener('mouseenter', () => ticker.style.animationPlayState = 'paused');
  ticker.addEventListener('mouseleave', () => ticker.style.animationPlayState = 'running');
}

// ===== SWIPE EN MÓVIL para carrito =====
let touchStartX = 0;
cartPanel.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
cartPanel.addEventListener('touchend', e => {
  if (e.changedTouches[0].clientX - touchStartX > 80) closeCart();
}, { passive: true });

// ===== INIT =====
updateCartUI();