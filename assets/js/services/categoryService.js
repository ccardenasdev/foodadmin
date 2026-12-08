const obtenerCategorias = async () => {
    const response = await fetch(`${API_URL}/categories`)
    return await revisarRespuesta(response)
}

const obtenerCategoriaPorId = async (id) => {
    const response = await fetch(`${API_URL}/categories/${id}`)
    return await revisarRespuesta(response)
}

const crearCategoriaService = async (categoria) => {
    const response = await fetch(`${API_URL}/categories`, {
        method: "POST",
        headers: obtenerHeaders(),
        body: JSON.stringify(categoria)
    })
    return await revisarRespuesta(response)
}

const editarCategoriaService = async (id, categoria) => {
    const response = await fetch(`${API_URL}/categories/${id}`, {
        method: "PUT",
        headers: obtenerHeaders(),
        body: JSON.stringify(categoria)
    })
    return await revisarRespuesta(response)
}

const eliminarCategoriaService = async (id) => {
    const response = await fetch(`${API_URL}/categories/${id}`, {
        method: "DELETE",
        headers: obtenerHeaders()
    })
    return await revisarRespuesta(response)
}
