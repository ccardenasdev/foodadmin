const obtenerPaises = async () => {
    const response = await axios.get(`${API_URL}/countries`)
    return response.data
}

const obtenerPaisPorId = async (id) => {
    const response = await axios.get(`${API_URL}/countries/${id}`)
    return response.data
}

const crearPaisService = async (pais) => {
    const response = await axios.post(`${API_URL}/countries`, pais, { headers: obtenerHeaders() })
    return response.data
}

const editarPaisService = async (id, pais) => {
    const response = await axios.put(`${API_URL}/countries/${id}`, pais, { headers: obtenerHeaders() })
    return response.data
}

const eliminarPaisService = async (id) => {
    const response = await axios.delete(`${API_URL}/countries/${id}`, { headers: obtenerHeaders() })
    return response.data
}
