const mostrarToast = (mensaje, color, icono) => {
    let contenedor = document.getElementById("contenedorToasts")

    let toast = document.createElement("div")
    toast.className = `toast align-items-center text-bg-${color} border-0`
    toast.innerHTML = `
    <div class="d-flex">
        <div class="toast-body">
            <i class="bi ${icono} me-1"></i> ${mensaje}
        </div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
    `
    contenedor.appendChild(toast)

    let toastBootstrap = new bootstrap.Toast(toast, { delay: 3500 })
    toastBootstrap.show()

    toast.addEventListener("hidden.bs.toast", () => {
        toast.remove()
    })
}

const notificarExito = (mensaje) => {
    mostrarToast(mensaje, "success", "bi-check-circle")
}

const notificarError = (mensaje) => {
    mostrarToast(mensaje, "danger", "bi-x-circle")
}

const notificarAviso = (mensaje) => {
    mostrarToast(mensaje, "warning", "bi-exclamation-triangle")
}

const confirmar = (texto, textoBoton = "Sí, eliminar") => {
    return new Promise((resolve) => {
        let elementoModal = document.getElementById("modalConfirmar")
        let modal = bootstrap.Modal.getOrCreateInstance(elementoModal)
        let boton = document.getElementById("btnConfirmar")
        let respondio = false

        document.getElementById("textoConfirmar").innerText = texto
        boton.innerText = textoBoton

        boton.onclick = () => {
            respondio = true
            modal.hide()
            resolve(true)
        }

        elementoModal.addEventListener("hidden.bs.modal", () => {
            if (!respondio) resolve(false)
        }, { once: true })

        modal.show()
    })
}

const confirmarEliminar = (nombre) => {
    return confirmar(`¿Seguro que quieres eliminar "${nombre}"? Esta acción no se puede deshacer.`)
}

const mostrarDetalle = (titulo, contenido) => {
    document.getElementById("tituloDetalle").innerHTML = titulo
    document.getElementById("cuerpoDetalle").innerHTML = contenido
    bootstrap.Modal.getOrCreateInstance(document.getElementById("modalDetalle")).show()
}

const mostrarCarga = () => {
    document.getElementById("cargando").classList.remove("d-none")
}

const ocultarCarga = () => {
    document.getElementById("cargando").classList.add("d-none")
}

const filaCargando = (columnas) => {
    return `
    <tr>
        <td colspan="${columnas}" class="text-center py-4 text-muted">
            <div class="spinner-border spinner-border-sm text-warning me-2"></div> Cargando...
        </td>
    </tr>
    `
}

const filaVacia = (columnas, mensaje) => {
    return `
    <tr>
        <td colspan="${columnas}" class="text-center py-4 text-muted">
            <i class="bi bi-inbox fs-3 d-block"></i> ${mensaje}
        </td>
    </tr>
    `
}

let avisoSesionMostrado = false

const manejarError = (error) => {
    console.error(error)

    let status = error.status
    let mensaje = error.message

    if (error.response) {
        status = error.response.status
        mensaje = error.response.data?.message || error.message
    }

    if (!status) {
        notificarError("No hay conexión con el servidor. Revisa que la API esté encendida.")
    } else if (status == 401) {
        if (avisoSesionMostrado) return
        avisoSesionMostrado = true
        notificarAviso("Tu sesión venció. Inicia sesión otra vez.")
        borrarSesion()
        mostrarLogin()
    } else if (status == 403) {
        notificarError("No tienes permiso para hacer esto. Solo el administrador puede.")
    } else {
        notificarError(mensaje)
    }
}
