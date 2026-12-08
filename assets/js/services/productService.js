const obtenerProductos = async (texto = "", pais = "", categoria = "") => {
    let url = `${API_URL}/products?search=${encodeURIComponent(texto)}&country=${pais}&category=${categoria}`
    const response = await fetch(url)
    return await revisarRespuesta(response)
}

const obtenerProductoPorId = async (id) => {
    const response = await fetch(`${API_URL}/products/${id}`)
    return await revisarRespuesta(response)
}

const crearProductoService = async (producto) => {
    const response = await axios.post(`${API_URL}/products`, producto, { headers: obtenerHeaders() })
    return response.data
}

const editarProductoService = async (id, producto) => {
    const response = await axios.put(`${API_URL}/products/${id}`, producto, { headers: obtenerHeaders() })
    return response.data
}

const eliminarProductoService = async (id) => {
    const response = await axios.delete(`${API_URL}/products/${id}`, { headers: obtenerHeaders() })
    return response.data
}
