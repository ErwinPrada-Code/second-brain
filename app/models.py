from pydantic import BaseModel

class Nota(BaseModel):
    id: str
    texto: str

class Nota_eliminar(BaseModel):
    id: str

class Nota_pregunta(BaseModel):
    texto: str