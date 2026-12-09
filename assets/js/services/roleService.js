const obtenerRoles = async () => {
    const response = await fetch(`${API_URL}/users/roles`, {
        headers: obtenerHeaders()
    })
    return await revisarRespuesta(response)
}
