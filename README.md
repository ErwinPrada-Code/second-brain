# 🧠 Segunda Memoria — Second Brain

Tu repositorio personal de conocimiento con **búsqueda semántica**. Guarda notas, ideas y fragmentos de texto, y recupéralos usando lenguaje natural — no palabras clave exactas.

---

## El problema

Los sistemas de notas tradicionales buscan por palabras exactas. Si guardaste *"cómo optimizar consultas en PostgreSQL"* y buscas *"mejorar rendimiento de base de datos"*, no encuentras nada.

Segunda Memoria entiende el **significado** de lo que escribes, no solo las palabras.

---

## Funcionalidades

- **Guardar notas** — texto libre, ideas, fragmentos, links
- **Búsqueda semántica** — encuentra notas por significado, no por coincidencia exacta
- **Editar y eliminar** — CRUD completo desde la interfaz
- **Score de similitud** — cada resultado muestra qué tan relevante es
- **Despliegue propio** — corre en tu servidor, tus datos no salen a ningún servicio externo

---

## Stack tecnológico

| Capa | Tecnología |
|------|-----------|
| Backend | Python 3.10+, FastAPI |
| Embeddings | sentence-transformers (`all-MiniLM-L6-v2`) |
| Base de datos vectorial | ChromaDB |
| Frontend | HTML, CSS, JavaScript (vanilla) |
| Servidor | Ubuntu Server, systemd |
| Acceso externo | Cloudflare Tunnel |

---

## Instalación

### Requisitos
- Python 3.10+
- pip
- Git

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/ErwinPrada-Code/second-brain.git
cd second-brain

# 2. Crear entorno virtual
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 3. Instalar dependencias
pip install -r requirements.txt

# 4. Configurar variables de entorno
cp .env.example .env
# Editar .env con tus valores

# 5. Iniciar el servidor
python -m app.main
```

El servidor corre en `http://localhost:8000` por defecto.

### Variables de entorno (`.env`)

```env
CHROMA_PATH=./data
EMBEDDING_MODEL=all-MiniLM-L6-v2
API_HOST=0.0.0.0
API_PORT=8000
COLLECTION_NAME=notas
```

---

## Uso

### Desde la interfaz web

Abre `http://localhost:8000` en tu navegador. Desde ahí puedes guardar, buscar, editar y eliminar notas.

### Desde la API directamente

**Guardar una nota:**
```bash
curl -X POST /notas/guardar \
  -H "Content-Type: application/json" \
  -d '{"texto": "Los índices en PostgreSQL mejoran el rendimiento en consultas frecuentes"}'
```

**Buscar por significado:**
```bash
curl -X POST /notas/buscar \
  -H "Content-Type: application/json" \
  -d '{"texto": "cómo optimizar bases de datos"}'
```

**Respuesta:**
```json
{
  "resultados": [
    {
      "id": "3f2a1b...",
      "texto": "Los índices en PostgreSQL mejoran el rendimiento en consultas frecuentes",
      "similitud": 0.847
    }
  ]
}
```

---

## Cómo funciona la búsqueda semántica

1. Al guardar una nota, el modelo `all-MiniLM-L6-v2` convierte el texto en un **vector de 384 dimensiones** (embedding)
2. Ese vector se almacena en **ChromaDB**
3. Al buscar, tu consulta también se convierte en un vector
4. ChromaDB encuentra los vectores más **cercanos geométricamente** — eso equivale a notas con significado similar

Todo corre **localmente**, sin APIs externas de IA.

---

## Roadmap

- [ ] Fechas de expiración para notas
- [ ] Scraping automático de links guardados
- [ ] Etiquetas y categorías
- [ ] Exportar notas a Markdown
- [ ] Autenticación básica

---

## Autor

**Erwin Prada** — Desarrollador Backend

- GitHub: [@ErwinPrada-Code](https://github.com/ErwinPrada-Code)
- LinkedIn: [Erwin Prada](https://www.linkedin.com/in/erwin-prada-b06b16364/)

---

