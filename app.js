// Secciones de cada municipio (el contenido está en datos.js)

const PESTANAS = {
  dashboard: "Dashboard",
  proyectos: "Proyectos",
  tiendas: "Tiendas de Re-Uso",
  cooperativas: "Cooperativas",
  ambiente: "Protección Ambiental",
};

const pedido = new URLSearchParams(location.search).get("m");
const municipio = MUNICIPIOS.some(([n]) => n === pedido) ? pedido : "Mayagüez";
const datos = DATOS[municipio];

const main = document.querySelector("main");
const dialogo = document.querySelector("dialog");
const menu = document.querySelector("#menu");
const selector = document.querySelector("#sel");

const imagen = (archivo, texto) =>
  `<div class="img"><img src="img/${archivo}" alt="${texto}"></div>`;

const VISTAS = {
  dashboard: () => `
    <div class="tablero">
      <div class="c ren">Renombre<h3>${datos.renombre}</h3></div>
      <div class="c">Gentilicio<h3>${datos.gentilicio}</h3></div>
      <div class="c">Población aproximada (${datos.ano})<h3>${datos.poblacion}</h3></div>
      <div class="c bandera">Bandera del Municipio${imagen(datos.bandera, "Bandera")}</div>
      <div class="c pobreza">Nivel de pobreza
        <div class="aro" style="--p:${datos.pobreza}">${datos.pobreza}%</div>
      </div>
      <div class="c desc"><h3>Descripción</h3><p>${datos.descripcion}</p></div>
      <div class="foto">${imagen(datos.foto, municipio)}</div>
    </div>`,

  proyectos: () => {
    const proyecto = ([nombre, archivo, texto]) =>
      `<div class="c"><h3>${nombre}</h3>${imagen(archivo, nombre)}<p>${texto}</p></div>`;
    const columnas = Object.entries(datos.proyectos).map(
      ([titulo, lista]) =>
        `<div class="col"><b>${titulo}</b>${lista.map(proyecto).join("")}</div>`,
    );
    return `<div class="grid">${columnas.join("")}</div>`;
  },

  tiendas: () => {
    const estrellas = (r) =>
      r
        ? "★".repeat(Math.floor(r)) + "☆".repeat(5 - Math.floor(r)) + " " + r
        : "Sin reseñas";
    const tiendas = datos.tiendas.map(
      (t, i) => `<button class="tienda" data-i="${i}">
        ${imagen(t.img, t.n)}<b>${t.n}</b><br>${estrellas(t.r)}
      </button>`,
    );
    return `<input class="buscar" type="search" placeholder="Buscar tienda" aria-label="Buscar tienda">
      <div class="grid">${tiendas.join("")}</div>`;
  },
};

// Reduce la letra de la descripción hasta que quepa sin desplazar
function ajustarDescripcion() {
  const caja = document.querySelector(".desc");
  if (!caja) return;
  const texto = caja.querySelector("p");
  let tamano = 18;
  texto.style.fontSize = tamano + "px";
  while (innerWidth > 900 && tamano > 9 && caja.scrollHeight > caja.clientHeight) {
    tamano -= 0.5;
    texto.style.fontSize = tamano + "px";
  }
}

function mostrar() {
  const hash = location.hash.slice(1);
  const actual = PESTANAS[hash] ? hash : "dashboard";

  menu.innerHTML =
    Object.entries(PESTANAS)
      .map(
        ([id, nombre]) =>
          `<a href="#${id}" class="${id === actual ? "on" : ""}">${nombre}</a>`,
      )
      .join("") + '<a href="index.html#mapa">Mapa</a>';

  const contenido =
    datos && VISTAS[actual]
      ? VISTAS[actual]()
      : '<p class="c">Información próximamente.</p>';
  const titulo = actual === "proyectos" ? "Proyectos Regenerativos" : PESTANAS[actual];

  main.className = actual;
  main.innerHTML = `<h1>${titulo} · ${municipio}</h1>${contenido}`;
  ajustarDescripcion();
}

function abrirTienda(t) {
  const enlace = (url, nombre) =>
    url ? `<a class="btn" href="${url}">${nombre}</a> ` : "";
  dialogo.innerHTML = `${imagen(t.img, t.n)}
    <h2>${t.n}</h2>
    <p>${t.desc || "Descripción próximamente."}</p>
    <p>Teléfono: ${t.tel || "—"}<br>Email: ${t.email || "—"}</p>
    <p>${enlace(t.fb, "Facebook")}${enlace(t.ig, "Instagram")}</p>
    <form method="dialog"><button class="btn o">Cerrar</button></form>`;
  dialogo.showModal();
}

selector.innerHTML = MUNICIPIOS.map(
  ([n]) => `<option ${n === municipio ? "selected" : ""}>${n}</option>`,
).join("");
selector.onchange = () => {
  location.href = `app.html?m=${encodeURIComponent(selector.value)}${location.hash}`;
};

main.oninput = (e) => {
  const busqueda = e.target.value.toLowerCase();
  document.querySelectorAll(".tienda").forEach((t) => {
    t.hidden = !t.textContent.toLowerCase().includes(busqueda);
  });
};
main.onclick = (e) => {
  const boton = e.target.closest(".tienda");
  if (boton) abrirTienda(datos.tiendas[boton.dataset.i]);
};

window.onhashchange = mostrar;
window.onresize = ajustarDescripcion;
window.onload = ajustarDescripcion;
document.fonts.ready.then(ajustarDescripcion);
mostrar();
