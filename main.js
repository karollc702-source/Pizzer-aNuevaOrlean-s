/* ══════════════════════════════════════════════════════════════
   main.js — Nueva Orlean's Pizzería
   ══════════════════════════════════════════════════════════════ */

/* ─── Navegación por páginas ─────────────────────────────────── */
function mostrarSeccion(id) {
  // Ocultar todas las páginas
  document.querySelectorAll('.pagina').forEach(p => {
    p.classList.remove('activa');
  });

  // Mostrar solo la página pedida
  const pagina = document.getElementById('pagina-' + id);
  if (pagina) {
    pagina.classList.add('activa');
  }

  // Ir arriba siempre
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Marcar link activo en el nav
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.remove('nav-activo');
    const fn = a.getAttribute('onclick') || '';
    if (fn.includes("'" + id + "'")) {
      a.classList.add('nav-activo');
    }
  });
}

/* ─── Tabs del Menú ──────────────────────────────────────────── */
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const categoria = tab.getAttribute('data-categoria');

    document.querySelectorAll('.pizza-card').forEach(card => {
      if (categoria === 'todas' || card.getAttribute('data-categoria') === categoria) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

/* ─── Navbar sombra al hacer scroll ─────────────────────────── */
const navbar = document.querySelector('nav');
window.addEventListener('scroll', () => {
  navbar.style.boxShadow = window.scrollY > 50
    ? '0 4px 30px rgba(0,0,0,.5)'
    : '0 3px 20px rgba(0,0,0,.35)';
});

/* ─── Botones Agregar ────────────────────────────────────────── */
document.addEventListener('click', e => {
  if (e.target.classList.contains('btn-add')) {
    const btn = e.target;
    const original = btn.textContent;
    btn.textContent = '✓ Agregado';
    btn.style.background = '#1a1a1a';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
      btn.disabled = false;
    }, 1500);
  }
});

/* ─── Inicio por defecto ─────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  mostrarSeccion('inicio');
});
