const pintarNavbar = (titulo) => {
    let navbar = document.getElementById("navbar")

    let usuario = obtenerUsuarioSesion()
    let nombre = "Usuario"
    let rol = ""

    if (usuario) {
        nombre = usuario.name
        rol = usuario.role
    }

    navbar.innerHTML = `
    <div class="d-flex align-items-center gap-2">
        <button type="button" class="btn btn-light d-lg-none" onclick="abrirCerrarMenu()">
            <i class="bi bi-list fs-5"></i>
        </button>
        <h1 class="titulo-pagina">${titulo}</h1>
    </div>
    <div class="d-flex align-items-center gap-3">
        <div class="usuario-navbar">
            <div class="avatar">${nombre.charAt(0).toUpperCase()}</div>
            <div class="d-none d-sm-block">
                <div class="fw-semibold">${nombre}</div>
                <small class="text-muted text-capitalize">${rol}</small>
            </div>
        </div>
        <button type="button" class="btn btn-outline-danger btn-sm" onclick="cerrarSesion()">
            <i class="bi bi-box-arrow-right"></i> <span class="d-none d-md-inline">Salir</span>
        </button>
    </div>
    `
}

const cerrarSesion = async () => {
    const confirmado = await confirmar("¿Quieres cerrar sesión?", "Sí, salir")

    if (confirmado) {
        borrarSesion()
        mostrarLogin()
        notificarExito("Sesión cerrada")
    }
}
