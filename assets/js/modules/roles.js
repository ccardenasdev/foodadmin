let dataRoles = []

const cargarRoles = async () => {
    try {
        const resultado = await obtenerRoles()
        dataRoles = resultado.data

        let opciones = ""
        dataRoles.forEach((rol) => {
            opciones += `<option value="${rol}">${rol}</option>`
        })

        document.getElementById("rolUsuario").innerHTML = `<option value="">-- Selecciona un rol --</option>` + opciones

        document.getElementById("filtroRol").innerHTML = `<option value="">Todos los roles</option>` + opciones
    } catch (error) {
        manejarError(error)
    }
}

const colorRol = (rol) => {
    if (rol == "administrador") {
        return "text-bg-warning"
    }
    return "text-bg-secondary"
}

