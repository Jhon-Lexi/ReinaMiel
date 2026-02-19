let productosData = [];
let carrito = [];

// Obtener productos del Backend
async function cargarProductos() {
    try {
        const respuesta = await fetch('http://localhost:3001/api/productos');
        productosData = await respuesta.json();
        renderizarProductos(productosData);
    } catch (error) {
        console.error("Error al cargar productos:", error);
        document.getElementById('contenedor-productos').innerHTML = "<p>Error al conectar con la tienda.</p>";
    }
}

// Renderizar los productos en la pagina
function renderizarProductos(lista) {
    const contenedor = document.getElementById('contenedor-productos');
    contenedor.innerHTML = "";

    lista.forEach(prod => {
        const card = document.createElement('div');
        card.className = 'producto-card';
        card.innerHTML = `
            <img src="${prod.imagen_url}" alt="${prod.nombre}">
            <h3>${prod.nombre}</h3>
            <p>${prod.descripcion}</p>
            <span class="precio">$${prod.precio}</span>
            <button class="btn-agregar" onclick="agregarAlCarrito(${prod.id})">Añadir al Carrito</button>
        `;
        contenedor.appendChild(card);
    });
}


function agregarAlCarrito(id) {
    const producto = productosData.find(p => p.id === id);
    const itemEnCarrito = carrito.find(item => item.id === id);

    if (itemEnCarrito) {
        itemEnCarrito.cantidad++;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }
    
    actualizarInterfazCarrito();
}

function actualizarInterfazCarrito() {
    const contenedorItems = document.getElementById('items-carrito');
    const totalElemento = document.getElementById('precio-total');
    
    contenedorItems.innerHTML = ""; 
    let totalGeneral = 0;

    if (carrito.length === 0) {
        contenedorItems.innerHTML = "<p>Tu panal está vacío 🍯</p>";
    } else {
        carrito.forEach((item, index) => {
            const subtotal = parseFloat(item.precio) * item.cantidad;
            totalGeneral += subtotal;

            const div = document.createElement('div');
            div.className = 'item-carrito';
            div.style = "display: flex; justify-content: space-between; margin-bottom: 8px; border-bottom: 1px solid #eee; padding-bottom: 4px;";
            div.innerHTML = `
                <div>
                    <strong>${item.nombre}</strong><br>
                    <small>${item.cantidad} x $${item.precio}</small>
                </div>
                <div>
                    <span>$${subtotal.toFixed(2)}</span>
                    <button onclick="eliminarDelCarrito(${index})" style="color:red; margin-left:10px; cursor:pointer; background:none; border:none;">×</button>
                </div>
            `;
            contenedorItems.appendChild(div);
        });
    }

    totalElemento.innerText = `$${totalGeneral.toFixed(2)}`;
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarInterfazCarrito();
}

document.addEventListener('DOMContentLoaded', cargarProductos);