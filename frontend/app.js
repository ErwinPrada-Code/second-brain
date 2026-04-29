// ── Estado ────────────────────────────────────────────────────
let idEditando = null;

// ── Toast ─────────────────────────────────────────────────────
// duration en ms: corto para guardar, normal para el resto
function showToast(msg, duration = 2800) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), duration);
}

// ── Actualizar badge de resultados ────────────────────────────
function updateBadge() {
  const items = document.querySelectorAll('#lista_tareas .note-card');
  const badge = document.getElementById('results-count');
  badge.textContent = items.length > 0 ? items.length : '—';
}

// ── Renderizar tarjeta individual ─────────────────────────────
function crearTarjeta(nota, id, delay = 0) {
  const card = document.createElement('div');
  card.className = 'note-card';
  card.dataset.id = id;
  card.style.animationDelay = `${delay}ms`;

  card.innerHTML = `
    <p class="note-text">${nota}</p>
    <div class="note-actions">
      <!-- FIX: type="button" en botones dinámicos para consistencia y seguridad -->
      <button type="button" class="btn-action btn-edit">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M9.5 2.5l2 2-7 7H2.5v-2l7-7z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
        </svg>
        Editar
      </button>
      <button type="button" class="btn-action btn-delete">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M2 3.5h10M5.5 3.5V2h3v1.5M5.5 6v4.5M8.5 6v4.5M3 3.5l.5 8h7l.5-8"
            stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        Eliminar
      </button>
    </div>
  `;

  // Listeners directos en la tarjeta (sin onclick en HTML)
  card.querySelector('.btn-edit').addEventListener('click', (e) => {
    e.preventDefault();
    EditarNota(id, nota);
  });

  card.querySelector('.btn-delete').addEventListener('click', (e) => {
    e.preventDefault();
    EliminarNota(id, card);
  });

  return card;
}

// ── Guardar / Actualizar nota ─────────────────────────────────
async function GuardarNota(e) {
  e.preventDefault();
  const notaInput = document.getElementById('guardar_nota').value.trim();

  if (notaInput === '') {
    showToast('Por favor, ingrese un texto para la nota.');
    return;
  }

  let respuesta;

  if (idEditando === null) {
    // ── Nota nueva ────────────────────────────────────────────
    const nuevoId = crypto.randomUUID();

    respuesta = await fetch('/notas/guardar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: nuevoId, texto: notaInput })
    });

    const resultado = await respuesta.json();

    // FIX: agregar la nueva tarjeta al DOM sin recargar la página.
    // Se elimina el empty-state si existe y se inserta la tarjeta al inicio de la lista.
    const listaTareas = document.getElementById('lista_tareas');
    const emptyState  = listaTareas.querySelector('.empty-state');
    if (emptyState) emptyState.remove();

    const nuevaTarjeta = crearTarjeta(notaInput, nuevoId);
    listaTareas.prepend(nuevaTarjeta);
    updateBadge();

    document.getElementById('guardar_nota').value = '';
    showToast(resultado.mensaje, 1400);

  } else {
    // ── Edición de nota existente ─────────────────────────────
    respuesta = await fetch('/notas/actualizar', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: idEditando, texto: notaInput })
    });

    // Actualizar el texto en la tarjeta existente sin borrar la lista
    const card = document.querySelector(`.note-card[data-id="${idEditando}"]`);
    if (card) {
      card.querySelector('.note-text').textContent = notaInput;
      card.style.animation = 'none';
      requestAnimationFrame(() => {
        card.style.animation = 'pulse 0.4s ease';
      });
    }

    idEditando = null;
    resetBotonGuardar();
    document.getElementById('panel-guardar').classList.remove('editing');
    document.getElementById('guardar_nota').value = '';

    const resultado = await respuesta.json();
    showToast(resultado.mensaje, 1400);
  }
}

// ── Buscar nota ───────────────────────────────────────────────
async function BuscarNota(e) {
  e.preventDefault();
  const notaInput = document.getElementById('buscar_nota').value.trim();
  if (notaInput === '') {
    showToast('Por favor, ingrese un texto para buscar.');
    return;
  }
  const respuesta = await fetch('/notas/buscar', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ texto: notaInput })
  });

  if (!respuesta.ok) {
    const errorData = await respuesta.json().catch(() => ({}));
    showToast(errorData.detail || 'Error al buscar notas');
    return;
  }

  const resultado = await respuesta.json();
  const listaTareas = document.getElementById('lista_tareas');
  const notas = resultado.resultados || [];

  listaTareas.innerHTML = '';

  if (notas.length === 0) {
    listaTareas.innerHTML = `
      <div class="empty-state">
        <p>No se encontraron notas similares.</p>
      </div>`;
    updateBadge();
    return;
  }

  notas.forEach((item, i) => {
    listaTareas.appendChild(crearTarjeta(item.texto, item.id, i * 60));
  });

  document.getElementById('buscar_nota').value = '';
  updateBadge();
}

// ── Eliminar nota ─────────────────────────────────────────────
// Recibe el elemento card directamente para borrarlo del DOM sin tocar las demás
async function EliminarNota(id, cardEl) {
  const respuesta = await fetch('/notas/eliminar', {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id })
  });

  const resultado = await respuesta.json();

  // Animar salida y remover solo esa tarjeta
  if (cardEl) {
    cardEl.classList.add('removing');
    cardEl.addEventListener('animationend', () => {
      cardEl.remove();
      updateBadge();

      // Si no quedan tarjetas, mostrar empty state
      const lista = document.getElementById('lista_tareas');
      if (lista.querySelectorAll('.note-card').length === 0) {
        lista.innerHTML = `
          <div class="empty-state">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" opacity="0.3">
              <rect x="8" y="6" width="24" height="30" rx="3" stroke="var(--text-muted)" stroke-width="1.5"/>
              <path d="M14 14h12M14 20h8M14 26h5" stroke="var(--text-muted)" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
            <p>Busca algo para ver tus notas aquí</p>
          </div>`;
        updateBadge();
      }
    }, { once: true });
  }

  showToast(resultado.mensaje, 2800);
}

// ── Editar nota ───────────────────────────────────────────────
function EditarNota(id, texto) {
  idEditando = id;
  document.getElementById('guardar_nota').value = texto;
  document.getElementById('panel-guardar').classList.add('editing');

  // Cambiar ícono y label del botón a "Actualizar"
  document.getElementById('iconGuardar').innerHTML = `
    <path d="M2 8l4 4 8-8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  `;
  document.getElementById('btnGuardarLabel').textContent = 'Actualizar';

  // Scroll suave al panel de guardar
  document.getElementById('panel-guardar').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ── Resetear botón Guardar ────────────────────────────────────
function resetBotonGuardar() {
  document.getElementById('iconGuardar').innerHTML = `
    <path d="M8 2v12M2 8h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  `;
  document.getElementById('btnGuardarLabel').textContent = 'Guardar';
}

// ── Shortcuts de teclado ──────────────────────────────────────
// Ctrl+Enter para guardar desde el textarea
document.getElementById('guardar_nota').addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault();
    GuardarNota(e);
  }
});

// Enter para buscar desde el input
document.getElementById('buscar_nota').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    BuscarNota(e);
  }
});

// ── Event listeners principales ───────────────────────────────
document.getElementById('btnGuardar').addEventListener('click', GuardarNota);
document.getElementById('btnBuscar').addEventListener('click', BuscarNota);
