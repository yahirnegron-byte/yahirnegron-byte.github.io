// Página de inicio: mapa, leyenda y equipo

const EQUIPO = [
  ["Dra. Ivonne del C. Díaz", "Departamento de Economía"],
  ["Jorge Rivera", "Ingeniería de Software"],
  ["Kenya Bayrón", "Administración de Empresas"],
  ["Roy Rivera", "Ingeniería Industrial"],
  ["Zarah Pena", "Ingeniería Química"],
  ["Yahir Negrón", "Ingeniería de Computadoras"],
  ["Lariana Quiñones", "Administración de Empresas en Mercadeo"],
  ["Rubén Méndez", "Economía"],
  ["Joyce Matos", "Ingeniería Química"],
  ["Jorge Mendez", "Ingeniería Civil"],
];
const ALUMNI = [["Victoria Franco"], ["Jeremy Gracia"]];

function colorDe(municipio) {
  const zona = Object.values(ZONAS).find((z) =>
    z.municipios.split(",").includes(municipio),
  );
  return zona.color;
}

function dibujarMunicipio([nombre, contorno, lineas, x, y, tamano, giro]) {
  const textos = lineas.map((linea, i) => {
    const alto = y + (i - (lineas.length - 1) / 2) * tamano * 1.1 + tamano * 0.35;
    return `<text x="${x}" y="${alto}" font-size="${tamano}"
      textLength="${linea.length * tamano * 0.51}"
      lengthAdjust="spacingAndGlyphs">${linea}</text>`;
  });

  return `<a href="app.html?m=${encodeURIComponent(nombre)}" aria-label="${nombre}">
    <path d="${contorno}" fill="${colorDe(nombre)}"><title>${nombre}</title></path>
    <g transform="rotate(${giro} ${x} ${y})">${textos.join("")}</g>
  </a>`;
}

function tarjeta([nombre, area = ""]) {
  return `<div><i>${nombre[0]}</i><b>${nombre}</b>Rol<small>${area}</small></div>`;
}

const mapa = document.querySelector(".mapa");
mapa.setAttribute("viewBox", VISTA);
mapa.innerHTML = MUNICIPIOS.map(dibujarMunicipio).join("");

document.querySelector(".leyenda").innerHTML = Object.entries(ZONAS)
  .map(
    ([nombre, z]) =>
      `<span><i style="background:${z.color}"></i>Zona ${nombre.toLowerCase()}</span>`,
  )
  .join("");

document.querySelector("#eq").innerHTML = EQUIPO.map(tarjeta).join("");
document.querySelector("#al").innerHTML = ALUMNI.map(tarjeta).join("");
