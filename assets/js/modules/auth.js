const iniciarSesion = async (evento) => {
    evento.preventDefault()

    let email = document.getElementById("email").value.trim()
    let password = document.getElementById("password").value
    let boton = document.getElementById("btnIngresar")

    if (email == "" || password == "") {
        notificarAviso("Escribe el correo y la contraseña")
        return
    }
    if (!email.includes("@") || !email.includes(".")) {
        notificarAviso("El correo no es válido")
        return
    }

    boton.disabled = true
    boton.innerHTML = `<span class="spinner-border spinner-border-sm"></span> Ingresando...`

    try {
        const resultado = await loginService(email, password)
        let usuario = resultado.data.user

        if (usuario.role != "administrador") {
            notificarError("Este panel es solo para administradores")
            return
        }

        localStorage.setItem("token", resultado.data.token)
        localStorage.setItem("usuario", JSON.stringify(usuario))

        notificarExito(resultado.message + ", " + usuario.name)
        mostrarPanel()
    } catch (error) {
        if (error.status == 401) {
            notificarError("Correo o contraseña incorrectos")
        } else {
            manejarError(error)
        }
    } finally {
        boton.disabled = false
        boton.innerHTML = `<i class="bi bi-box-arrow-in-right"></i> Ingresar`
        document.getElementById("password").value = ""
    }
}

const verPassword = () => {
    let input = document.getElementById("password")
    let icono = document.getElementById("iconoPassword")

    if (input.type == "password") {
        input.type = "text"
        icono.className = "bi bi-eye-slash"
    } else {
        input.type = "password"
        icono.className = "bi bi-eye"
    }
}

document.getElementById("formLogin").addEventListener("submit", iniciarSesion)

const cargarPerfil = () => {
    let saludo = document.getElementById("saludo")

    let promesa = perfilService()
    console.log("Promesa del perfil:", promesa)

    promesa
        .then((response) => {
            let usuario = response.data.data
            saludo.innerHTML = `¡Hola, ${usuario.name}! 👋`
            document.getElementById("perfilEmail").innerText = usuario.email
            document.getElementById("perfilRol").innerText = usuario.role
            document.getElementById("perfilTelefono").innerText = usuario.phone || "Sin teléfono"
        })
        .catch((error) => {
            saludo.innerHTML = "¡Hola!"
            manejarError(error)
        })
        .finally(() => {
            console.log("Consulta del perfil finalizada")
        })
}

const cargarIndicadores = async () => {
    mostrarCarga()
    try {
        const [productos, categorias, paises, usuarios] = await Promise.all([
            axios.get(`${API_URL}/products`),
            axios.get(`${API_URL}/categories`),
            axios.get(`${API_URL}/countries`),
            axios.get(`${API_URL}/users`, { headers: obtenerHeaders() })
        ])

        let listaProductos = productos.data.data

        document.getElementById("totalProductos").innerText = productos.data.total
        document.getElementById("totalCategorias").innerText = categorias.data.total
        document.getElementById("totalPaises").innerText = paises.data.total
        document.getElementById("totalUsuarios").innerText = usuarios.data.total

        let disponibles = 0
        listaProductos.forEach((elemento) => {
            if (elemento.available == true) {
                disponibles++
            }
        })
        document.getElementById("totalDisponibles").innerText = disponibles
        document.getElementById("totalAgotados").innerText = listaProductos.length - disponibles

        pintarProductosPorPais(listaProductos, paises.data.data)
    } catch (error) {
        manejarError(error)
    } finally {
        ocultarCarga()
    }
}

const pintarProductosPorPais = (listaProductos, listaPaises) => {
    let contenedor = document.getElementById("productosPorPais")
    contenedor.innerHTML = ""

    if (listaPaises.length == 0) {
        contenedor.innerHTML = `<p class="text-muted text-center">No hay países registrados</p>`
        return
    }

    listaPaises.forEach((pais) => {
        let cantidad = 0
        listaProductos.forEach((producto) => {
            if (producto.country && producto.country._id == pais._id) {
                cantidad++
            }
        })

        let textoPlatos = cantidad + " platos"
        if (cantidad == 1) {
            textoPlatos = "1 plato"
        }

        let porcentaje = 0
        if (listaProductos.length > 0) {
            porcentaje = Math.round((cantidad / listaProductos.length) * 100)
        }

        contenedor.innerHTML += `
        <div class="mb-3">
            <div class="d-flex justify-content-between">
                <span>${mostrarBandera(pais.flag)} ${pais.name}</span>
                <span class="fw-semibold">${textoPlatos}</span>
            </div>
            <div class="progress" style="height: 8px;">
                <div class="progress-bar bg-warning" style="width: ${porcentaje}%"></div>
            </div>
        </div>
        `
    })
}

secciones.dashboard = () => {
    cargarPerfil()
    cargarIndicadores()
}
