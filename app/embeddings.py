from sentence_transformers import SentenceTransformer
from dotenv import load_dotenv
import os


def cargar_modelo():
    load_dotenv()
    return os.getenv("EMBEDDING_MODEL")

traductor = SentenceTransformer(cargar_modelo())

def obtener_embedding(texto):
    return traductor.encode(texto)