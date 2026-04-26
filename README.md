# 🧠 Segunda Memoria — App de Notas con Búsqueda Semántica

> Guarda notas, ideas y links. Luego pregúntale cosas como *"¿qué apunté sobre bases de datos?"* y encuentra respuestas por **significado**, no por palabras exactas.

---

## 📌 ¿Qué es esto?

Segunda Memoria es una aplicación personal de notas potenciada con **inteligencia artificial**. A diferencia de las apps de notas tradicionales, esta no busca por palabras clave — entiende el **significado** de tus preguntas y encuentra las notas más relevantes aunque uses palabras completamente distintas.

Este proyecto es parte de mi portafolio como desarrollador. Si te interesa conectar o tienes feedback, puedes encontrarme en [LinkedIn](https://www.linkedin.com/in/erwin-prada).

---

## ✨ Funcionalidades

- 📝 Guardar notas, ideas y links
- 🔍 Búsqueda semántica en lenguaje natural
- ✏️ Editar y eliminar notas
- 🌐 Accesible desde cualquier dispositivo (PC y celular)
- 💾 Almacenamiento local con base de datos vectorial

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Rol |
|---|---|
| **Python** | Lenguaje principal |
| **FastAPI** | API REST |
| **ChromaDB** | Base de datos vectorial local |
| **Sentence Transformers** | Modelo de embeddings (`all-MiniLM-L6-v2`) |
| **Uvicorn** | Servidor ASGI |
| **Pydantic** | Validación de datos |

---

## 🏗️ Arquitectura

```
[Cliente 📱💻]
      │
      │ HTTP
      ▼
[FastAPI — Uvicorn]
      │
      ├──► embeddings.py → Convierte texto en vectores
      │
      └──► database.py   → Guarda/busca en ChromaDB
                │
                ▼
           [data/ — ChromaDB]
```

Cuando guardas una nota, el texto se convierte en una lista de números que representa su **significado**. Al hacer una pregunta, esa pregunta también se convierte en números y Chroma encuentra las notas con números más cercanos — las más relevantes semánticamente.

---

## 🚀 Instalación y uso

### Requisitos previos

- Python 3.10+
- Git

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/ErwinPrada-Code/segunda-memoria.git
cd segunda-memoria

# 2. Instalar dependencias
pip install -r requirements.txt

# 3. Configurar variables de entorno
cp .env.example .env
# Edita el .env si necesitas cambiar alguna configuración

# 4. Correr el servidor
python app/main.py
```

### Acceder a la API

Una vez corriendo, abre tu navegador en:

```
http://localhost:8000/docs
```

Verás la documentación interactiva de Swagger donde puedes probar todos los endpoints.

---

## 📡 Endpoints

| Método | Ruta | Descripción |
|---|---|---|
| `POST` | `/notas/guardar` | Guarda una nota nueva |
| `POST` | `/notas/buscar` | Busca notas por significado |
| `PUT` | `/notas/actualizar` | Actualiza una nota existente |
| `DELETE` | `/notas/eliminar` | Elimina una nota por ID |

---

## 📁 Estructura del proyecto

```
segunda-memoria/
├── app/
│   ├── main.py           # Punto de entrada, arranca FastAPI
│   ├── database.py       # Conexión y operaciones con ChromaDB
│   ├── embeddings.py     # Conversión de texto a vectores
│   ├── models.py         # Esquemas de datos con Pydantic
│   └── routes/
│       └── notes.py      # Endpoints de la API
├── frontend/             # Interfaz web (en desarrollo)
├── data/                 # Base de datos local (generada automáticamente)
├── .env.example          # Plantilla de configuración
├── requirements.txt      # Dependencias del proyecto
└── README.md
```

---

## ⚙️ Variables de entorno

Crea un archivo `.env` basado en `.env.example`:

```env
CHROMA_PATH=../data
EMBEDDING_MODEL=all-MiniLM-L6-v2
API_HOST=0.0.0.0
API_PORT=8000
COLLECTION_NAME=notes
```

---

## 🗺️ Roadmap

- [x] Backend con FastAPI
- [x] Base de datos vectorial con ChromaDB
- [x] Búsqueda semántica funcional
- [ ] Frontend web (HTML/CSS/JS)
- [ ] Soporte para guardar links con scraping automático
- [ ] Autenticación de usuario
- [ ] Despliegue en servidor propio

---

## 👨‍💻 Autor

**Erwin Prada**  
Estudiante de desarrollo de software apasionado por la IA y las aplicaciones prácticas.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Erwin%20Prada-blue?logo=linkedin)](https://www.linkedin.com/in/erwin-prada)
[![GitHub](https://img.shields.io/badge/GitHub-ErwinPrada--Code-black?logo=github)](https://github.com/ErwinPrada-Code)

---

## 📄 Licencia

MIT License — siéntete libre de usar, modificar y distribuir este proyecto.