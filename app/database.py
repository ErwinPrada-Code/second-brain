from embeddings import obtener_embedding
import chromadb
from dotenv import load_dotenv
import os

load_dotenv()

#guarda los datos en disco (en ./data)
cliente = chromadb.PersistentClient(path=os.getenv("CHROMA_PATH"))

#crea la "tabla" si no existe o la abre si ya existe
coleccion = cliente.get_or_create_collection(name=os.getenv("COLLECTION_NAME"))

def guardar_nota(id, texto):
    embedding = obtener_embedding(texto)
    coleccion.add(
        ids=[id],
        embeddings=[embedding],
        documents=[texto]
    )

def eliminar_nota(id):
    coleccion.delete(ids=[id])

def actualizar_nota(id,texto):
    eliminar_nota(id)
    guardar_nota(id,texto)

def buscar_nota(pregunta):
    embedding = obtener_embedding(pregunta)
    # Chroma busca y devuelve las 3 notas mas parecidas
    return coleccion.query(
    query_embeddings=[embedding],
    n_results=3
    )