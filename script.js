// --- 1. LÓGICA DEL CARRITO ---
let cantidadCarrito = 0;

function agregarAlCarrito(nombreProducto, precio) {
    cantidadCarrito++;
    document.getElementById('contador-carrito').innerText = cantidadCarrito;
    mostrarNotificacion(`Añadiste: ${nombreProducto} (Q ${precio.toLocaleString()})`);
}

// --- 2. LÓGICA DEL MODAL (Vista rápida interactiva) ---
const modal = document.getElementById('modal-producto');
const btnModalComprar = document.getElementById('btn-modal-comprar');

function abrirModal(titulo, precio, descripcion, imagenSrc) {
    document.getElementById('modal-titulo').innerText = titulo;
    document.getElementById('modal-precio').innerText = `Q ${precio.toLocaleString()}.00`;
    document.getElementById('modal-desc').innerText = descripcion;
    document.getElementById('modal-img').src = imagenSrc;

    // Le damos la funcionalidad al botón dentro del modal
    btnModalComprar.onclick = function() {
        agregarAlCarrito(titulo, precio);
        cerrarModal();
    };

    modal.style.display = 'flex';
}

function cerrarModal() {
    modal.style.display = 'none';
}

// Cerrar el modal si el usuario hace clic afuera de la caja
window.onclick = function(evento) {
    if (evento.target === modal) {
        cerrarModal();
    }
}

// --- 3. LÓGICA DE FILTROS DE ROPA ---
function filtrarProductos(categoria) {
    const productos = document.querySelectorAll('.tarjeta-producto');
    const botones = document.querySelectorAll('.btn-filtro');

    // Cambiar estado activo de los botones
    botones.forEach(btn => btn.classList.remove('activo'));
    event.target.classList.add('activo');

    // Mostrar/Ocultar productos según categoría
    productos.forEach(producto => {
        const categoriasProducto = producto.getAttribute('data-categoria');
        
        if (categoria === 'todos' || categoriasProducto.includes(categoria)) {
            producto.classList.remove('oculto');
            // Retrasar levemente la animación para que se vea fluido
            setTimeout(() => {
                producto.style.opacity = '1';
                producto.style.transform = 'translateY(0)';
            }, 50);
        } else {
            producto.style.opacity = '0';
            producto.style.transform = 'translateY(20px)';
            setTimeout(() => {
                producto.classList.add('oculto');
            }, 400); // Esperar a que termine la animación
        }
    });
}

// --- 4. LÓGICA DEL FORMULARIO ---
const formulario = document.getElementById('formulario-contacto');

formulario.addEventListener('submit', function(evento) {
    evento.preventDefault(); 
    const nombreUsuario = document.getElementById('nombre').value;
    
    mostrarNotificacion(`¡Gracias ${nombreUsuario}! Tu mensaje ha sido enviado.`);
    formulario.reset(); 
});

// --- 5. FUNCIÓN DE NOTIFICACIONES ELEGANTES ---
function mostrarNotificacion(mensaje) {
    const cuadroNotificacion = document.getElementById('notificacion');
    cuadroNotificacion.innerText = mensaje;
    cuadroNotificacion.classList.remove('oculto');
    
    setTimeout(() => {
        cuadroNotificacion.classList.add('oculto');
    }, 3500);
}

// --- 6. ANIMACIONES AL HACER SCROLL ---
document.addEventListener('DOMContentLoaded', () => {
    const elementosAnimables = document.querySelectorAll('.animar-scroll');

    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1 
    });

    elementosAnimables.forEach(elemento => {
        observador.observe(elemento);
    });
});