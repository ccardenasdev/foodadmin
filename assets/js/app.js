let secciones = {}

let titulos = {
    dashboard: "Dashboard",
    productos: "Productos",
    categorias: "Categorías",
    paises: "Países",
    usuarios: "Usuarios"
}

const borrarSesion = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("usuario")
}

const mostrarLogin = () => {
    document.getElementById("vistaPanel").classList.add("d-none")
    document.getElementById("vistaLogin").classList.remove("d-none")
    document.getElementById("formLogin").reset()
}

const mostrarPanel = () => {
    avisoSesionMostrado = false
    document.getElementById("vistaLogin").classList.add("d-none")
    document.getElementById("vistaPanel").classList.remove("d-none")
    mostrarSeccion("dashboard")
}

const mostrarSeccion = (nombre) => {
    let todas = document.querySelectorAll(".seccion")
    todas.forEach((seccion) => {
        seccion.classList.add("d-none")
    })
    document.getElementById("seccion-" + nombre).classList.remove("d-none")

    pintarSidebar(nombre)
    pintarNavbar(titulos[nombre])
    cerrarMenu()

    if (secciones[nombre]) {
        secciones[nombre]()
    }
}

const mostrarBandera = (flag) => {
    if (!flag) return "🏳️"
    if (flag.startsWith("http")) {
        return `<img src="${flag}" alt="bandera" width="22">`
    }
    return flag
}

const formatoPrecio = (precio) => {
    return "$" + Number(precio).toLocaleString("es-CO")
}

const formatoFecha = (fecha) => {
    if (!fecha) return "-"
    return new Date(fecha).toLocaleDateString("es-CO")
}

const urlValida = (texto) => {
    return texto.startsWith("http://") || texto.startsWith("https://")
}

document.addEventListener("DOMContentLoaded", () => {
    if (obtenerToken()) {
        mostrarPanel()
    } else {
        mostrarLogin()
    }
})
