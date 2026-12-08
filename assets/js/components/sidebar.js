let opcionesMenu = [
    { texto: "Dashboard", icono: "bi-speedometer2", seccion: "dashboard" },
    { texto: "Productos", icono: "bi-egg-fried", seccion: "productos" },
    { texto: "Categorías", icono: "bi-tags", seccion: "categorias" },
    { texto: "Países", icono: "bi-globe-americas", seccion: "paises" },
    { texto: "Usuarios", icono: "bi-people", seccion: "usuarios" }
]

const pintarSidebar = (seccionActiva) => {
    let sidebar = document.getElementById("sidebar")
    let enlaces = ""

    opcionesMenu.forEach((elemento) => {
        let clase = ""
        if (elemento.seccion == seccionActiva) {
            clase = "activo"
        }
        enlaces += `
        <button type="button" class="enlace-menu ${clase}" onclick="mostrarSeccion('${elemento.seccion}')">
            <i class="bi ${elemento.icono}"></i> ${elemento.texto}
        </button>
        `
    })

    sidebar.innerHTML = `
    <div class="logo-sidebar">
        <img src="assets/images/logo.svg" alt="FoodAdmin" width="40">
        <span>Food<b>Admin</b></span>
    </div>
    <nav class="menu">
        ${enlaces}
    </nav>
    <div class="pie-sidebar">
        <small>Panel administrativo de domicilios</small>
    </div>
    `
}

const abrirCerrarMenu = () => {
    document.getElementById("sidebar").classList.toggle("abierto")
    document.getElementById("fondoMenu").classList.toggle("d-none")
}

const cerrarMenu = () => {
    document.getElementById("sidebar").classList.remove("abierto")
    document.getElementById("fondoMenu").classList.add("d-none")
}
