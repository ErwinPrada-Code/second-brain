import uuid
from fastapi import APIRouter
from ..database import buscar_nota, guardar_nota, eliminar_nota, actualizar_nota
from ..models import Nota, Nota_eliminar, Nota_pregunta, Nota_nueva

router = APIRouter()

@router.post("/notas/guardar")
def guardar(nota: Nota_nueva):
    nuevo_id = str(uuid.uuid4())
    guardar_nota(nuevo_id, nota.texto)
    return {"mensaje": "Nota guardada", "id": nuevo_id}

@router.delete("/notas/eliminar")
def eliminar(nota: Nota_eliminar):
    eliminar_nota(nota.id)
    return {"mensaje": "Nota eliminada"}

@router.put("/notas/actualizar")
def actualizar(nota: Nota):
    actualizar_nota(nota.id, nota.texto)
    return {"mensaje": "Nota actualizada"}

@router.post("/notas/buscar")
def pregunta(nota: Nota_pregunta):
    resultado = buscar_nota(nota.texto)
    ids = resultado.get("ids", [[]])[0]
    documentos = resultado.get("documents", [[]])[0]
    distancias = resultado.get("distances", [[]])[0]
    
    resultados_limpios = []
    for i in range(len(ids)):
        similitud = 1 / (1 + distancias[i]) if distancias[i] is not None else 0
        resultados_limpios.append({
            "id": ids[i],
            "texto": documentos[i],
            "similitud": round(similitud, 3)
        })
    
    return {"resultados": resultados_limpios}
