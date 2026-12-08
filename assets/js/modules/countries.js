let dataPaises = []
let modalPais = new bootstrap.Modal(document.getElementById("modalPais"))

const listarPaises = async () => {
    let tabla = document.getElementById("tablaPaises")
    tabla.innerHTML = filaCargando(6)

    try {
        const resultado = await obtenerPaises()
        dataPaises = resultado.data
        pintarPaises(dataPaises)
    } catch (error) {
        tabla.innerHTML = filaVacia(6, "No se pudieron cargar los países")
        manejarError(error)
    }
}

const pintarPaises = (lista) => {
    let tabla = document.getElementById("tablaPaises")
    tabla.innerHTML = ""
    document.getElementById("contadorPaises").innerText = lista.length

    if (lista.length == 0) {
        tabla.innerHTML = filaVacia(6, "No hay países registrados")
        return
    }

    lista.forEach((elemento, index) => {
        let imagen = `<div class="miniatura-vacia"><i class="bi bi-image"></i></div>`
        if (elemento.image) {
            imagen = `<img src="${elemento.image}" class="miniatura" alt="${elemento.name}">`
        }

        let fila = document.createElement("tr")
        fila.innerHTML = `
        <td>${index + 1}</td>
        <td class="fs-4">${mostrarBandera(elemento.flag)}</td>
        <td class="fw-semibold">${elemento.name}</td>
        <td><span class="badge text-bg-dark">${elemento.code}</span></td>
        <td>${imagen}</td>
        <td class="text-center text-nowrap">
            <button type="button" class="btn btn-sm btn-light" title="Ver" onclick="verPais('${elemento._id}')"><i class="bi bi-eye"></i></button>
            <button type="button" class="btn btn-sm btn-warning" title="Editar" onclick="abrirEditarPais('${elemento._id}')"><i class="bi bi-pencil"></i></button>
            <button type="button" class="btn btn-sm btn-danger" title="Eliminar" onclick="eliminarPais('${elemento._id}')"><i class="bi bi-trash"></i></button>
        </td>
        `
        tabla.appendChild(fila)
    })
}

const buscarPais = () => {
    let texto = document.getElementById("buscarPais").value.toLowerCase()
    let filtrados = []

    dataPaises.forEach((elemento) => {
        if (elemento.name.toLowerCase().includes(texto) || elemento.code.toLowerCase().includes(texto)) {
            filtrados.push(elemento)
        }
    })
    pintarPaises(filtrados)
}

const verPais = async (id) => {
    mostrarCarga()
    try {
        const resultado = await obtenerPaisPorId(id)
        let pais = resultado.data

        mostrarDetalle(`${mostrarBandera(pais.flag)} ${pais.name}`, `
            ${pais.image ? `<img src="${pais.image}" class="img-fluid rounded mb-3" style="max-height:180px">` : ""}
            <p><b>Código:</b> ${pais.code}</p>
            <small class="text-muted">Creado el ${formatoFecha(pais.createdAt)}</small>
        `)
    } catch (error) {
        manejarError(error)
    } finally {
        ocultarCarga()
    }
}

const limpiarFormPais = () => {
    document.getElementById("idPais").value = ""
    document.getElementById("nombrePais").value = ""
    document.getElementById("codigoPais").value = ""
    document.getElementById("banderaPais").value = ""
    document.getElementById("imagenPais").value = ""
}

const abrirCrearPais = () => {
    limpiarFormPais()
    document.getElementById("tituloModalPais").innerText = "Nuevo país"
    modalPais.show()
}

const abrirEditarPais = (id) => {
    let pais = null
    for (let i = 0; i < dataPaises.length; i++) {
        if (dataPaises[i]._id == id) {
            pais = dataPaises[i]
        }
    }
    if (!pais) return

    document.getElementById("idPais").value = pais._id
    document.getElementById("nombrePais").value = pais.name
    document.getElementById("codigoPais").value = pais.code
    document.getElementById("banderaPais").value = pais.flag || ""
    document.getElementById("imagenPais").value = pais.image || ""
    document.getElementById("tituloModalPais").innerText = "Editar país"
    modalPais.show()
}

const guardarPais = async () => {
    let id = document.getElementById("idPais").value
    let name = document.getElementById("nombrePais").value.trim()
    let code = document.getElementById("codigoPais").value.trim().toUpperCase()
    let flag = document.getElementById("banderaPais").value.trim()
    let image = document.getElementById("imagenPais").value.trim()

    if (name == "" || code == "") {
        notificarAviso("El nombre y el código son obligatorios")
        return
    }
    if (code.length < 2 || code.length > 3) {
        notificarAviso("El código debe tener 2 o 3 letras. Ejemplo: CO, MX")
        return
    }
    if (image != "" && !urlValida(image)) {
        notificarAviso("La imagen debe ser una URL que empiece por http:// o https://")
        return
    }

    let pais = { name, code, flag, image }

    mostrarCarga()
    try {
        let resultado
        if (id == "") {
            resultado = await crearPaisService(pais)
        } else {
            resultado = await editarPaisService(id, pais)
        }
        modalPais.hide()
        notificarExito(resultado.message)
        listarPaises()
    } catch (error) {
        manejarError(error)
    } finally {
        ocultarCarga()
    }
}

const eliminarPais = async (id) => {
    let nombre = ""
    dataPaises.forEach((elemento) => {
        if (elemento._id == id) nombre = elemento.name
    })

    const confirmado = await confirmarEliminar(nombre)
    if (!confirmado) return

    mostrarCarga()
    try {
        const resultado = await eliminarPaisService(id)
        notificarExito(resultado.message)
        listarPaises()
    } catch (error) {
        if (error.response && error.response.status == 409) {
            notificarError(error.response.data.message + ". Primero cambia o elimina esos productos.")
        } else {
            manejarError(error)
        }
    } finally {
        ocultarCarga()
    }
}

secciones.paises = listarPaises
