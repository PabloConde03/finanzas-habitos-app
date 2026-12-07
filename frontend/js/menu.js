// Menú lateral: cada enlace muestra su vista y queda marcado como activo.
// Dashboard enseña todo; Finanzas y Hábitos enseñan solo su bloque.
// La vista va en el hash de la URL (#finanzas, #habitos), así que el botón
// Atrás del navegador y recargar la página también funcionan.

const VISTAS = {
  dashboard: { titulo: 'Dashboard', ocultar: [] },
  finanzas: { titulo: 'Finanzas', ocultar: ['habitos'] },
  habitos: { titulo: 'Hábitos', ocultar: ['resumen', 'finanzas'] },
};
const ACTIVO = ['bg-acento-suave', 'font-semibold'];
const INACTIVO = ['text-slate-600', 'hover:bg-acento-suave'];

const enlaces = document.querySelectorAll('nav a[data-vista]');
const titulo = document.getElementById('titulo-vista');
const contenido = document.getElementById('contenido');

function mostrarVista() {
  const nombre = location.hash.slice(1);
  const vista = VISTAS[nombre] ? nombre : 'dashboard';

  for (const id of ['resumen', 'finanzas', 'habitos']) {
    document.getElementById(id).classList.toggle('hidden', VISTAS[vista].ocultar.includes(id));
  }
  // Con un solo bloque, que ocupe todo el ancho
  contenido.classList.toggle('xl:grid-cols-2', vista === 'dashboard');
  titulo.textContent = VISTAS[vista].titulo;

  for (const enlace of enlaces) {
    const activo = enlace.dataset.vista === vista;
    enlace.classList.remove(...(activo ? INACTIVO : ACTIVO));
    enlace.classList.add(...(activo ? ACTIVO : INACTIVO));
    if (activo) enlace.setAttribute('aria-current', 'page');
    else enlace.removeAttribute('aria-current');
  }
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', mostrarVista);
mostrarVista();
