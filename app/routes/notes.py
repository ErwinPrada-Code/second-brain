from fastapi import APIRouter
from database import buscar_nota,guardar_nota,eliminar_nota, actualizar_nota
from models import Nota, Nota_eliminar, Nota_pregunta

router = APIRouter()

@router.post("/notas/guardar")
def guardar(nota: Nota):
    guardar_nota(nota.id, nota.texto)
    return {"mensaje": "Nota guardada"}

@router.delete("/notas/eliminar")
def eliminar(nota: Nota_eliminar):
    eliminar_nota(nota.id)
    return{"mensaje": "Nota eliminada"}

@router.put("/notas/actulizar")
def actulizar(nota: Nota):
    actualizar_nota(nota.id,nota.texto)
    return{"mensaje": "Nota actulizada"}

@router.post("/notas/buscar")
def pregunta(nota: Nota_pregunta):
    return{"mensaje": buscar_nota(nota.texto)}