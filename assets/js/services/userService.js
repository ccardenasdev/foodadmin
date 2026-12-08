const obtenerUsuarios = async () => {
    const response = await axios.get(`${API_URL}/users`, { headers: obtenerHeaders() })
    return response.data
}

const obtenerUsuarioPorId = async (id) => {
    const response = await axios.get(`${API_URL}/users/${id}`, { headers: obtenerHeaders() })
    return response.data
}

const crearUsuarioService = async (usuario) => {
    const response = await fetch(`${API_URL}/users`, {
        method: "POST",
        headers: obtenerHeaders(),
        body: JSON.stringify(usuario)
    })
    return await revisarRespuesta(response)
}

const editarUsuarioService = async (id, usuario) => {
    const response = await fetch(`${API_URL}/users/${id}`, {
        method: "PUT",
        headers: obtenerHeaders(),
        body: JSON.stringify(usuario)
    })
    return await revisarRespuesta(response)
}

const eliminarUsuarioService = async (id) => {
    const response = await fetch(`${API_URL}/users/${id}`, {
        method: "DELETE",
        headers: obtenerHeaders()
    })
    return await revisarRespuesta(response)
}
