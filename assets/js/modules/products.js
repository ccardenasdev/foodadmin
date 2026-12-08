let dataProductos = []
let modalProducto = new bootstrap.Modal(document.getElementById("modalProducto"))

const cargarSelects = async () => {
    try {
        const [paises, categorias] = await Promise.all([
            obtenerPaises(),
            obtenerCategorias()
        ])

        let opcionesPais = ""
        paises.data.forEach((elemento) => {
            opcionesPais += `<option value="${elemento._id}">${elemento.flag || ""} ${elemento.name}</option>`
        })

        let opcionesCategoria = ""
        categorias.data.forEach((elemento) => {
            opcionesCategoria += `<option value="${elemento._id}">${elemento.name}</option>`
        })

        document.getElementById("filtroPais").innerHTML = `<option value="">Todos los países</option>` + opcionesPais
        document.getElementById("filtroCategoria").innerHTML = `<option value="">Todas las categorías</option>` + opcionesCategoria

        document.getElementById("paisProducto").innerHTML = `<option value="">-- Selecciona un país --</option>` + opcionesPais
        document.getElementById("categoriaProducto").innerHTML = `<option value="">-- Selecciona una categoría --</option>` + opcionesCategoria
    } catch (error) {
        manejarError(error)
    }
}

const listarProductos = async () => {
    let tabla = document.getElementById("tablaProductos")
    tabla.innerHTML = filaCargando(7)

    let texto = document.getElementById("buscarProducto").value.trim()
    let pais = document.getElementById("filtroPais").value
    let categoria = document.getElementById("filtroCategoria").value

    try {
        const resultado = await obtenerProductos(texto, pais, categoria)
        dataProductos = resultado.data
        pintarProductos()
    } catch (error) {
        tabla.innerHTML = filaVacia(7, "No se pudieron cargar los productos")
        manejarError(error)
    }
}

const pintarProductos = () => {
    let tabla = document.getElementById("tablaProductos")
    tabla.innerHTML = ""
    document.getElementById("contadorProductos").innerText = dataProductos.length

    if (dataProductos.length == 0) {
        tabla.innerHTML = filaVacia(7, "No hay productos con esos filtros")
        return
    }

    dataProductos.forEach((elemento) => {
        let imagen = `<div class="miniatura-vacia"><i class="bi bi-egg-fried"></i></div>`
        if (elemento.image) {
            imagen = `<img src="${elemento.image}" class="miniatura" alt="${elemento.name}">`
        }

        let disponible = `<span class="badge bg-success-subtle text-success">Disponible</span>`
        if (elemento.available == false) {
            disponible = `<span class="badge bg-danger-subtle text-danger">Agotado</span>`
        }

        let pais = elemento.country ? `${mostrarBandera(elemento.country.flag)} ${elemento.country.name}` : "-"
        let categoria = elemento.category ? elemento.category.name : "-"

        let fila = document.createElement("tr")
        fila.innerHTML = `
        <td>${imagen}</td>
        <td class="fw-semibold">${elemento.name}</td>
        <td>${pais}</td>
        <td><span class="badge text-bg-light">${categoria}</span></td>
        <td>${formatoPrecio(elemento.price)}</td>
        <td>${disponible}</td>
        <td class="text-center text-nowrap">
            <button type="button" class="btn btn-sm btn-light" title="Ver" onclick="verProducto('${elemento._id}')"><i class="bi bi-eye"></i></button>
            <button type="button" class="btn btn-sm btn-warning" title="Editar" onclick="abrirEditarProducto('${elemento._id}')"><i class="bi bi-pencil"></i></button>
            <button type="button" class="btn btn-sm btn-danger" title="Eliminar" onclick="eliminarProducto('${elemento._id}')"><i class="bi bi-trash"></i></button>
        </td>
        `
        tabla.appendChild(fila)
    })
}

const limpiarFiltros = () => {
    document.getElementById("buscarProducto").value = ""
    document.getElementById("filtroPais").value = ""
    document.getElementById("filtroCategoria").value = ""
    listarProductos()
}

const verProducto = async (id) => {
    mostrarCarga()
    try {
        const resultado = await obtenerProductoPorId(id)
        let producto = resultado.data

        mostrarDetalle(producto.name, `
            ${producto.image ? `<img src="${producto.image}" class="img-fluid rounded mb-3" style="max-height:200px">` : ""}
            <p>${producto.description || "Sin descripción"}</p>
            <ul class="list-group">
                <li class="list-group-item"><b>Precio:</b> ${formatoPrecio(producto.price)}</li>
                <li class="list-group-item"><b>País:</b> ${producto.country ? mostrarBandera(producto.country.flag) + " " + producto.country.name : "-"}</li>
                <li class="list-group-item"><b>Categoría:</b> ${producto.category ? producto.category.name : "-"}</li>
                <li class="list-group-item"><b>Estado:</b> ${producto.available ? "✅ Disponible" : "❌ Agotado"}</li>
            </ul>
        `)
    } catch (error) {
        manejarError(error)
    } finally {
        ocultarCarga()
    }
}

const limpiarFormProducto = () => {
    document.getElementById("idProducto").value = ""
    document.getElementById("nombreProducto").value = ""
    document.getElementById("precioProducto").value = ""
    document.getElementById("paisProducto").value = ""
    document.getElementById("categoriaProducto").value = ""
    document.getElementById("descripcionProducto").value = ""
    document.getElementById("imagenProducto").value = ""
    document.getElementById("disponibleProducto").checked = true
}

const abrirCrearProducto = () => {
    limpiarFormProducto()
    document.getElementById("tituloModalProducto").innerText = "Nuevo producto"
    modalProducto.show()
}

const abrirEditarProducto = (id) => {
    let producto = null
    for (let i = 0; i < dataProductos.length; i++) {
        if (dataProductos[i]._id == id) {
            producto = dataProductos[i]
        }
    }
    if (!producto) return

    document.getElementById("idProducto").value = producto._id
    document.getElementById("nombreProducto").value = producto.name
    document.getElementById("precioProducto").value = producto.price
    document.getElementById("paisProducto").value = producto.country ? producto.country._id : ""
    document.getElementById("categoriaProducto").value = producto.category ? producto.category._id : ""
    document.getElementById("descripcionProducto").value = producto.description || ""
    document.getElementById("imagenProducto").value = producto.image || ""
    document.getElementById("disponibleProducto").checked = producto.available
    document.getElementById("tituloModalProducto").innerText = "Editar producto"
    modalProducto.show()
}

const guardarProducto = async () => {
    let id = document.getElementById("idProducto").value
    let name = document.getElementById("nombreProducto").value.trim()
    let precio = document.getElementById("precioProducto").value
    let country = document.getElementById("paisProducto").value
    let category = document.getElementById("categoriaProducto").value
    let description = document.getElementById("descripcionProducto").value.trim()
    let image = document.getElementById("imagenProducto").value.trim()
    let available = document.getElementById("disponibleProducto").checked

    if (name == "" || precio == "") {
        notificarAviso("El nombre y el precio son obligatorios")
        return
    }
    if (Number(precio) < 0) {
        notificarAviso("El precio no puede ser negativo")
        return
    }
    if (country == "" || category == "") {
        notificarAviso("Debes seleccionar el país y la categoría")
        return
    }
    if (image != "" && !urlValida(image)) {
        notificarAviso("La imagen debe ser una URL que empiece por http:// o https://")
        return
    }

    let producto = {
        name,
        price: Number(precio),
        country,
        category,
        description,
        image,
        available
    }

    mostrarCarga()
    try {
        let resultado
        if (id == "") {
            resultado = await crearProductoService(producto)
        } else {
            resultado = await editarProductoService(id, producto)
        }
        modalProducto.hide()
        notificarExito(resultado.message)
        listarProductos()
    } catch (error) {
        manejarError(error)
    } finally {
        ocultarCarga()
    }
}

const eliminarProducto = async (id) => {
    let nombre = ""
    dataProductos.forEach((elemento) => {
        if (elemento._id == id) nombre = elemento.name
    })

    const confirmado = await confirmarEliminar(nombre)
    if (!confirmado) return

    mostrarCarga()
    try {
        const resultado = await eliminarProductoService(id)
        notificarExito(resultado.message)
        listarProductos()
    } catch (error) {
        manejarError(error)
    } finally {
        ocultarCarga()
    }
}

document.getElementById("buscarProducto").addEventListener("keyup", (evento) => {
    if (evento.key == "Enter") {
        listarProductos()
    }
})

secciones.productos = () => {
    cargarSelects()
    listarProductos()
}
