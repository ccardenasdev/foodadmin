let dataUsuarios = []
let modalUsuario = new bootstrap.Modal(document.getElementById("modalUsuario"))

const listarUsuarios = async () => {
    let tabla = document.getElementById("tablaUsuarios")
    tabla.innerHTML = filaCargando(7)

    try {
        const resultado = await obtenerUsuarios()
        dataUsuarios = resultado.data
        filtrarUsuarios()
    } catch (error) {
        tabla.innerHTML = filaVacia(7, "No se pudieron cargar los usuarios")
        manejarError(error)
    }
}

const pintarUsuarios = (lista) => {
    let tabla = document.getElementById("tablaUsuarios")
    tabla.innerHTML = ""
    document.getElementById("contadorUsuarios").innerText = lista.length

    if (lista.length == 0) {
        tabla.innerHTML = filaVacia(7, "No hay usuarios para mostrar")
        return
    }

    lista.forEach((elemento, index) => {
        let fila = document.createElement("tr")
        fila.innerHTML = `
        <td>${index + 1}</td>
        <td>
            <div class="d-flex align-items-center gap-2">
                <div class="avatar avatar-sm">${elemento.name.charAt(0).toUpperCase()}</div>
                <span class="fw-semibold">${elemento.name}</span>
            </div>
        </td>
        <td>${elemento.email}</td>
        <td>${elemento.phone || "-"}</td>
        <td><span class="badge ${colorRol(elemento.role)} text-capitalize">${elemento.role}</span></td>
        <td>${formatoFecha(elemento.createdAt)}</td>
        <td class="text-center text-nowrap">
            <button type="button" class="btn btn-sm btn-light" title="Ver" onclick="verUsuario('${elemento._id}')"><i class="bi bi-eye"></i></button>
            <button type="button" class="btn btn-sm btn-warning" title="Editar" onclick="abrirEditarUsuario('${elemento._id}')"><i class="bi bi-pencil"></i></button>
            <button type="button" class="btn btn-sm btn-danger" title="Eliminar" onclick="eliminarUsuario('${elemento._id}')"><i class="bi bi-trash"></i></button>
        </td>
        `
        tabla.appendChild(fila)
    })
}

const filtrarUsuarios = () => {
    let texto = document.getElementById("buscarUsuario").value.toLowerCase()
    let rol = document.getElementById("filtroRol").value
    let filtrados = []

    dataUsuarios.forEach((elemento) => {
        let coincideTexto = elemento.name.toLowerCase().includes(texto) || elemento.email.toLowerCase().includes(texto)
        let coincideRol = rol == "" || elemento.role == rol

        if (coincideTexto && coincideRol) {
            filtrados.push(elemento)
        }
    })
    pintarUsuarios(filtrados)
}

const verUsuario = async (id) => {
    mostrarCarga()
    try {
        const resultado = await obtenerUsuarioPorId(id)
        let usuario = resultado.data

        mostrarDetalle(usuario.name, `
            <ul class="list-group">
                <li class="list-group-item"><b>Correo:</b> ${usuario.email}</li>
                <li class="list-group-item"><b>Teléfono:</b> ${usuario.phone || "-"}</li>
                <li class="list-group-item"><b>Rol:</b> ${usuario.role}</li>
                <li class="list-group-item"><b>Registrado:</b> ${formatoFecha(usuario.createdAt)}</li>
            </ul>
        `)
    } catch (error) {
        manejarError(error)
    } finally {
        ocultarCarga()
    }
}

const limpiarFormUsuario = () => {
    document.getElementById("idUsuario").value = ""
    document.getElementById("nombreUsuario").value = ""
    document.getElementById("correoUsuario").value = ""
    document.getElementById("passwordUsuario").value = ""
    document.getElementById("telefonoUsuario").value = ""
    document.getElementById("rolUsuario").value = ""
}

const abrirCrearUsuario = () => {
    limpiarFormUsuario()
    document.getElementById("tituloModalUsuario").innerText = "Nuevo usuario"
    document.getElementById("ayudaPassword").innerText = "Mínimo 6 caracteres"
    modalUsuario.show()
}

const abrirEditarUsuario = (id) => {
    let usuario = null
    for (let i = 0; i < dataUsuarios.length; i++) {
        if (dataUsuarios[i]._id == id) {
            usuario = dataUsuarios[i]
        }
    }
    if (!usuario) return

    document.getElementById("idUsuario").value = usuario._id
    document.getElementById("nombreUsuario").value = usuario.name
    document.getElementById("correoUsuario").value = usuario.email
    document.getElementById("passwordUsuario").value = ""
    document.getElementById("telefonoUsuario").value = usuario.phone || ""
    document.getElementById("rolUsuario").value = usuario.role
    document.getElementById("tituloModalUsuario").innerText = "Editar usuario"
    document.getElementById("ayudaPassword").innerText = "Déjala vacía si no la quieres cambiar"
    modalUsuario.show()
}

const guardarUsuario = async () => {
    let id = document.getElementById("idUsuario").value
    let name = document.getElementById("nombreUsuario").value.trim()
    let email = document.getElementById("correoUsuario").value.trim()
    let password = document.getElementById("passwordUsuario").value
    let phone = document.getElementById("telefonoUsuario").value.trim()
    let role = document.getElementById("rolUsuario").value

    if (name == "" || email == "") {
        notificarAviso("El nombre y el correo son obligatorios")
        return
    }
    if (!email.includes("@") || !email.includes(".")) {
        notificarAviso("El correo no es válido")
        return
    }
    if (id == "" && password == "") {
        notificarAviso("La contraseña es obligatoria para un usuario nuevo")
        return
    }
    if (password != "" && password.length < 6) {
        notificarAviso("La contraseña debe tener mínimo 6 caracteres")
        return
    }
    if (role == "") {
        notificarAviso("Debes seleccionar un rol")
        return
    }

    let usuario = { name, email, phone, role }

    if (password != "") {
        usuario.password = password
    }

    mostrarCarga()
    try {
        let resultado
        if (id == "") {
            resultado = await crearUsuarioService(usuario)
        } else {
            resultado = await editarUsuarioService(id, usuario)
        }
        modalUsuario.hide()
        notificarExito(resultado.message)
        listarUsuarios()
    } catch (error) {
        manejarError(error)
    } finally {
        ocultarCarga()
        document.getElementById("passwordUsuario").value = ""
    }
}

const eliminarUsuario = async (id) => {
    let usuarioSesion = obtenerUsuarioSesion()

    if (usuarioSesion && usuarioSesion._id == id) {
        notificarError("No puedes eliminar tu propio usuario mientras tienes la sesión abierta")
        return
    }

    let nombre = ""
    dataUsuarios.forEach((elemento) => {
        if (elemento._id == id) nombre = elemento.name
    })

    const confirmado = await confirmarEliminar(nombre)
    if (!confirmado) return

    mostrarCarga()
    try {
        const resultado = await eliminarUsuarioService(id)
        notificarExito(resultado.message)
        listarUsuarios()
    } catch (error) {
        manejarError(error)
    } finally {
        ocultarCarga()
    }
}

secciones.usuarios = () => {
    cargarRoles()
    listarUsuarios()
}
