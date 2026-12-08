const API_URL = "http://localhost:3001/api"

const obtenerToken = () => {
    return localStorage.getItem("token")
}

const obtenerUsuarioSesion = () => {
    return JSON.parse(localStorage.getItem("usuario")) || null
}

const obtenerHeaders = () => {
    return {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${obtenerToken()}`
    }
}

const revisarRespuesta = async (response) => {
    let resultado = await response.json()

    if (!response.ok) {
        let error = new Error(resultado.message || `Error HTTP: ${response.status}`)
        error.status = response.status
        throw error
    }

    return resultado
}
