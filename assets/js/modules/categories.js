let dataCategorias = []
let modalCategoria = new bootstrap.Modal(document.getElementById("modalCategoria"))

const listarCategorias = async () => {
    let tabla = document.getElementById("tablaCategorias")
    tabla.innerHTML = filaCargando(5)

    try {
        const resultado = await obtenerCategorias()
        dataCategorias = resultado.data
        pintarCategorias(dataCategorias)
    } catch (error) {
        tabla.innerHTML = filaVacia(5, "No se pudieron cargar las categorías")
        manejarError(error)
    }
}

const pintarCategorias = (lista) => {
    let tabla = document.getElementById("tablaCategorias")
    tabla.innerHTML = ""
    document.getElementById("contadorCategorias").innerText = lista.length

    if (lista.length == 0) {
        tabla.innerHTML = filaVacia(5, "No hay categorías registradas")
        return
    }

    lista.forEach((elemento, index) => {
        let imagen = `<div class="miniatura-vacia"><i class="bi bi-tags"></i></div>`
        if (elemento.image) {
            imagen = `<img src="${elemento.image}" class="miniatura" alt="${elemento.name}">`
        }

        let fila = document.createElement("tr")
        fila.innerHTML = `
        <td>${index + 1}</td>
        <td>${imagen}</td>
        <td class="fw-semibold">${elemento.name}</td>
        <td class="text-muted">${elemento.description || "Sin descripción"}</td>
        <td class="text-center text-nowrap">
            <button type="button" class="btn btn-sm btn-light" title="Ver" onclick="verCategoria('${elemento._id}')"><i class="bi bi-eye"></i></button>
            <button type="button" class="btn btn-sm btn-warning" title="Editar" onclick="abrirEditarCategoria('${elemento._id}')"><i class="bi bi-pencil"></i></button>
            <button type="button" class="btn btn-sm btn-danger" title="Eliminar" onclick="eliminarCategoria('${elemento._id}')"><i class="bi bi-trash"></i></button>
        </td>
        `
        tabla.appendChild(fila)
    })
}

const buscarCategoria = () => {
    let texto = document.getElementById("buscarCategoria").value.toLowerCase()
    let filtradas = []

    dataCategorias.forEach((elemento) => {
        if (elemento.name.toLowerCase().includes(texto)) {
            filtradas.push(elemento)
        }
    })
    pintarCategorias(filtradas)
}

const verCategoria = async (id) => {
    mostrarCarga()
    try {
        const resultado = await obtenerCategoriaPorId(id)
        let categoria = resultado.data

        mostrarDetalle(categoria.name, `
            ${categoria.image ? `<img src="${categoria.image}" class="img-fluid rounded mb-3" style="max-height:180px">` : ""}
            <p>${categoria.description || "Sin descripción"}</p>
            <small class="text-muted">Creada el ${formatoFecha(categoria.createdAt)}</small>
        `)
    } catch (error) {
        manejarError(error)
    } finally {
        ocultarCarga()
    }
}

const limpiarFormCategoria = () => {
    document.getElementById("idCategoria").value = ""
    document.getElementById("nombreCategoria").value = ""
    document.getElementById("descripcionCategoria").value = ""
    document.getElementById("imagenCategoria").value = ""
}

const abrirCrearCategoria = () => {
    limpiarFormCategoria()
    document.getElementById("tituloModalCategoria").innerText = "Nueva categoría"
    modalCategoria.show()
}

const abrirEditarCategoria = (id) => {
    let categoria = null
    for (let i = 0; i < dataCategorias.length; i++) {
        if (dataCategorias[i]._id == id) {
            categoria = dataCategorias[i]
        }
    }
    if (!categoria) return

    document.getElementById("idCategoria").value = categoria._id
    document.getElementById("nombreCategoria").value = categoria.name
    document.getElementById("descripcionCategoria").value = categoria.description || ""
    document.getElementById("imagenCategoria").value = categoria.image || ""
    document.getElementById("tituloModalCategoria").innerText = "Editar categoría"
    modalCategoria.show()
}

const guardarCategoria = async () => {
    let id = document.getElementById("idCategoria").value
    let name = document.getElementById("nombreCategoria").value.trim()
    let description = document.getElementById("descripcionCategoria").value.trim()
    let image = document.getElementById("imagenCategoria").value.trim()

    if (name == "") {
        notificarAviso("El nombre de la categoría es obligatorio")
        return
    }
    if (name.length < 3) {
        notificarAviso("El nombre debe tener mínimo 3 letras")
        return
    }
    if (image != "" && !urlValida(image)) {
        notificarAviso("La imagen debe ser una URL que empiece por http:// o https://")
        return
    }

    let categoria = { name, description, image }

    mostrarCarga()
    try {
        let resultado
        if (id == "") {
            resultado = await crearCategoriaService(categoria)
        } else {
            resultado = await editarCategoriaService(id, categoria)
        }
        modalCategoria.hide()
        notificarExito(resultado.message)
        listarCategorias()
    } catch (error) {
        manejarError(error)
    } finally {
        ocultarCarga()
    }
}

const eliminarCategoria = async (id) => {
    let nombre = ""
    dataCategorias.forEach((elemento) => {
        if (elemento._id == id) nombre = elemento.name
    })

    const confirmado = await confirmarEliminar(nombre)
    if (!confirmado) return

    mostrarCarga()
    try {
        const resultado = await eliminarCategoriaService(id)
        notificarExito(resultado.message)
        listarCategorias()
    } catch (error) {
        if (error.status == 409) {
            notificarError(error.message + ". Primero cambia o elimina esos productos.")
        } else {
            manejarError(error)
        }
    } finally {
        ocultarCarga()
    }
}

secciones.categorias = listarCategorias
