// Variable para almacenar el ID de la nota que se está editando
let idEditando = null;

async function GuardarNota() {
    const notaInput = document.getElementById('guardar_nota').value;

    if (notaInput === "") {
        alert("Por favor, ingrese un texto para la nota.");
        return;
    }

    // Variable para almacenar la respuesta de la solicitud
    let respuesta;

    // Si no se está editando ninguna nota, se crea una nueva. De lo contrario, se actualiza la nota existente.
    if (idEditando === null) {
        respuesta = await fetch("http://localhost:8000/notas/guardar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: crypto.randomUUID(), texto: notaInput })
        })
    } else {
        respuesta = await fetch("http://localhost:8000/notas/actualizar", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
       body: JSON.stringify({ id: idEditando, texto: notaInput })
        })
        // Reiniciar la variable de edición después de actualizar
        idEditando = null;
    }

    document.getElementById('guardar_nota').value = '';
    const resultado = await respuesta.json();
    alert(resultado.mensaje);
}

async function BuscarNota() {
    const notaInput = document.getElementById('buscar_nota').value;

    if (notaInput === "") {
        alert("Por favor, ingrese un texto para buscar.");
        return;
    }

    const respuesta = await fetch("http://localhost:8000/notas/buscar", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({texto: notaInput })
    })

    const resultado = await respuesta.json();
    const listaTareas = document.getElementById('lista_tareas');
    
    const notas = resultado.mensaje.documents[0];
    const ids = resultado.mensaje.ids[0];

    let html = '';
    notas.forEach((nota, indice) => {
        const id = ids[indice];
        html += `<li>${nota} 
        <button onclick="EliminarNota('${id}')">Eliminar</button>
        <button onclick="EditarNota('${id}', '${nota}')">Editar</button>
        </li>`;
    });
    listaTareas.innerHTML = `<ul>${html}</ul>`;

    document.getElementById('buscar_nota').value = '';
}

async function EliminarNota(id) {
    const respuesta = await fetch("http://localhost:8000/notas/eliminar", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id })
    })

    const resultado = await respuesta.json();
    alert(resultado.mensaje);
}

function EditarNota(id, texto) {
    idEditando = id;
    document.getElementById('guardar_nota').value = texto;
}



//Agregar nota 
document.getElementById("btnGuardar").addEventListener("click", GuardarNota)
//Buscar nota
document.getElementById("btnBuscar").addEventListener("click", BuscarNota)