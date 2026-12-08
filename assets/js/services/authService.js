const loginService = async (email, password) => {
    const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    })
    return await revisarRespuesta(response)
}

const perfilService = () => {
    return axios.get(`${API_URL}/auth/profile`, { headers: obtenerHeaders() })
}
