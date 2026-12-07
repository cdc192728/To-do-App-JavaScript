
function agregarTarea() {
    
    //obtenemos el valor del campo de la tarea
    let nuevaTareaTexto = document.getElementById("nuevaTarea").value;

    // Validamos que el valor no sea vacío
    if(nuevaTareaTexto === ""){
        alert("Por favor, ingrese una tarea");
        return;
    }

    // crear elemento en la lista
    let nuevaTarea = document.createElement("li");
    nuevaTarea.textContent = nuevaTareaTexto + " ";

    //crear boton eliminar
    let botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.onclick = function() { nuevaTarea.remove(); }

    // agregar boton eliminar al elemento de la lista
    nuevaTarea.appendChild(botonEliminar);

    //agregar el elemento / la tarea a la lista
    document.getElementById("listaTareas").appendChild(nuevaTarea); 

    // limpiar el cuadro de texto nombre tarea
    document.getElementById("nuevaTarea").value = "";

}
