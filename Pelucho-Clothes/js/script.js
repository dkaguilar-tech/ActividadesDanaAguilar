// inicialiar para los iconos de lucide //




         // testimonio activo del carrusel


document.addEventListener("DOMContentLoaded", () => {
  // inicializar íconos de Lucide
  if (window.lucide) {
    lucide.createIcons();
  }});


  // reproducir video
// Selecciona todas las tarjetas que contienen un video.
const videoCards = document.querySelectorAll('[data-video-card]');




// Detecta si el dispositivo dispone de ratón/trackpad y puede usar hover.
const hoverAvailable = window.matchMedia('(hover: hover) and (pointer: fine)');




/**
Actualiza el texto, el icono y los atributos accesibles del botón.
@param {HTMLElement} card - Tarjeta que contiene el video.
@param {boolean} isPlaying - Indica si el video se está reproduciendo.
 */
function updateVideoButton(card, isPlaying) {
  const toggleButton = card.querySelector('[data-video-toggle]');
  const toggleText = card.querySelector('[data-toggle-text]');
  const toggleIcon = card.querySelector('[data-toggle-icon]');




  if (!toggleButton || !toggleText || !toggleIcon) return;




  toggleButton.setAttribute('aria-pressed', String(isPlaying));
  toggleButton.setAttribute(
    'aria-label',
    isPlaying ? 'Pausar video' : 'Reproducir video'
  );




  toggleText.textContent = isPlaying ? 'Pausar video' : 'Reproducir video';
  toggleIcon.textContent = isPlaying ? 'Ⅱ' : '▶';
}




/**
Reproduce el video de una tarjeta.
play() devuelve una promesa; se captura el error por si el navegador
bloquea la reproducción automática.
@param {HTMLElement} card - Tarjeta del video.
 */
async function playCardVideo(card) {
  const video = card.querySelector('[data-hover-video]');
  if (!video) return;




  try {
    // El video está silenciado para permitir la reproducción automática.
    video.muted = true;
    await video.play();
    card.classList.add('is-playing');
    updateVideoButton(card, true);
  } catch (error) {
    // Si el navegador no permite reproducirlo, se conserva el estado visual.
    console.warn('No se pudo iniciar el video:', error);
    updateVideoButton(card, false);
  }
}




/**
Pausa el video y lo devuelve al primer fotograma.
@param {HTMLElement} card - Tarjeta del video.
 */
function pauseCardVideo(card) {
  const video = card.querySelector('[data-hover-video]');
  if (!video) return;




  video.pause();




  // Volver al inicio permite que el video arranque desde el principio
  // cada vez que el usuario vuelva a pasar el cursor por encima.
  try {
    video.currentTime = 0;
  } catch (error) {
    // Algunos navegadores pueden no permitir cambiar currentTime antes
    // de que los metadatos del video estén disponibles.
  }




  card.classList.remove('is-playing');
  updateVideoButton(card, false);
}




// Configuración individual de cada tarjeta de video.
videoCards.forEach((card) => {
  const video = card.querySelector('[data-hover-video]');
  const toggleButton = card.querySelector('[data-video-toggle]');




  if (!video) return;




  // Estado inicial del botón.
  updateVideoButton(card, false);




  // En computadoras: comenzar al entrar con el cursor.
  card.addEventListener('pointerenter', (event) => {
    if (hoverAvailable.matches && event.pointerType === 'mouse') {
      playCardVideo(card);
    }
  });




  // En computadoras: pausar al salir de la tarjeta.
  card.addEventListener('pointerleave', (event) => {
    if (hoverAvailable.matches && event.pointerType === 'mouse') {
      pauseCardVideo(card);
    }
  });




  // En celular/tablet: el botón permite iniciar y pausar el video con un toque.
  if (toggleButton) {
    toggleButton.addEventListener('click', () => {
      if (video.paused) {
        playCardVideo(card);
      } else {
        video.pause();
        card.classList.remove('is-playing');
        updateVideoButton(card, false);
      }
    });
  }




  // Si el video termina por alguna razón, sincroniza el control.
  video.addEventListener('pause', () => {
    if (video.currentTime > 0 && !hoverAvailable.matches) {
      card.classList.remove('is-playing');
      updateVideoButton(card, false);
    }
  });
});

//Catalogo de sueteres pelucho clothes//

const catalogopeluchoclothes = [
  // --- SECCIÓN 1: Razas pequeñas ---
  {
    id: 1,
    nombre: "Sueter ligero",
    categoria: "Razas-pequeñas",
    image: "img/Ropa 4.jpg",
    etiqueta: "Raza-pequeña",
    descripcion: "Sueter ligero y adorable diseñado especialmente para perros pequeños.",
    precio: 220
  },
  {
    id: 2,
    nombre: "Chaleco de peluche",
    categoria: "Razas-pequeñas",
    image: "img/Ropa 5.jpg",
    etiqueta: "Raza-pequeña",
    descripcion: "Chaleco ultra suave tipo peluche para mantener calentito a tu lomito.",
    precio: 270
  },
  {
    id: 3,
    nombre: "Mameluco dinosaurio",
    categoria: "Razas-pequeñas",
    image: "img/Ropa 6.jpg",
    etiqueta: "Raza-pequeña",
    descripcion: "Prenda cómoda y fácil con un diseño adorable.",
    precio: 240
  },
  {
    id: 4,
    nombre: "Sudadera con capucha",
    categoria: "Razas-pequeñas",
    image: "img/Ropa 8.avif",
    etiqueta: "Raza-pequeña",
    descripcion: "Diseño con capucha que brinda protección extra contra el frío.",
    precio: 250
  },
  {
    id: 5,
    nombre: "Vestido de peluche",
    categoria: "Razas-pequeñas",
    image: "img/Ropa 9.jpg",
    etiqueta: "Raza-pequeña",
    descripcion: "Vestido afelpado con ajuste perfecto para razas miniatura y pequeñas.",
    precio: 230
  },
  {
    id: 6,
    nombre: "Sueter tejido",
    categoria: "Razas-pequeñas",
    image: "img/Ropa 12.webp",
    etiqueta: "Raza-pequeña",
    descripcion: "Sueter tejido que conserva el calor sin limitar el movimiento.",
    precio: 245
  },

  // --- SECCIÓN 2: Razas medianas ---
  {
    id: 7,
    nombre: "Smoking elegante",
    categoria: "Razas-medianas",
    image: "img/Ropa 1.jpg",
    etiqueta: "Raza-mediana",
    descripcion: "Elegante smoking para perros medianos, ideal para ocasiones especiales",
    precio: 250
  },
  {
    id: 8,
    nombre: "Sueter de borrego",
    categoria: "Razas-medianas",
    image: "img/Ropa 2.jpg",
    etiqueta: "Raza-mediana",
    descripcion: "Sueter cálido y cómodo para perros medianos, ideal para días fríos.",
    precio: 300
  },
  {
    id: 9,
    nombre: "Chaleco de invierno",
    categoria: "Razas-medianas",
    image: "img/Ropa 10.jpg",
    etiqueta: "Raza-mediana",
    descripcion: "Chaleco acolchado ligero que protege del viento y el frío.",
    precio: 280
  },
  {
    id: 10,
    nombre: "Sueter aterciopleado",
    categoria: "Razas-medianas",
    image: "img/Ropa 11.jpg",
    etiqueta: "Raza-mediana",
    descripcion: "Sueter suave para paseos diarios con estilo.",
    precio: 260
  },
  {
    id: 11,
    nombre: "Sueter tejido clásico",
    categoria: "Razas-medianas",
    image: "img/Ropa 14.webp",
    etiqueta: "Raza-mediana",
    descripcion: "Tejido suave y elástico que se ajusta cómodamente al cuerpo.",
    precio: 290
  },
  {
    id: 12,
    nombre: "Sudadera con gorro ajustable",
    categoria: "Razas-medianas",
    image: "img/Ropa 17.webp",
    etiqueta: "Raza-mediana",
    descripcion: "Sudadera con gorro ajustable para mayor abrigo.",
    precio: 350
  },

  // --- SECCIÓN 3: Razas grandes (6 productos) ---
  {
    id: 13,
    nombre: "Sueter navideño",
    categoria: "Razas-grandes",
    image: "img/Ropa 3.jpg",
    etiqueta: "Raza-grande",
    descripcion: "Sueter amplio navideño resistente ideal para perros de talla grande.",
    precio: 360
  },
  {
    id: 14,
    nombre: "Chaleco impermeable",
    categoria: "Razas-grandes",
    image: "img/Ropa 7.jpg",
    etiqueta: "Raza-grande",
    descripcion: "Protección contra lluvia y viento con cierre práctico.",
    precio: 420
  },
  {
    id: 15,
    nombre: "Playera deportiva",
    categoria: "Razas-grandes",
    image: "img/Ropa 13.jpg",
    etiqueta: "Raza-grande",
    descripcion: "Estilo moderno y tela transpirable para caminatas largas.",
    precio: 340
  },
  {
    id: 16,
    nombre: "Chaleco ligero",
    categoria: "Razas-grandes",
    image: "img/Ropa 15.jpg",
    etiqueta: "Raza-grande",
    descripcion: "Diseño ligero y transpirable para mayor confort.",
    precio: 450
  },
  {
    id: 17,
    nombre: "Sudadera deportiva con capucha",
    categoria: "Razas-grandes",
    image: "img/Ropa 16.jpg",
    etiqueta: "Raza-grande",
    descripcion: "Diseño moderno perfectopara actividades al aire libre.",
    precio: 390
  },
  {
    id: 18,
    nombre: "Sueter de animal print",
    categoria: "Razas-grandes",
    image: "img/Ropa 18.jpg",
    etiqueta: "Raza-grande",
    descripcion: "Acabado único y suave para que tu mascota luzca increíble.",
    precio: 380
  }
];


  //

  //Filtro para seleccionar los productos 
const gridProductos = document.getElementById("PeluchoClothes-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");


const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-peluchoclothes");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");


let carrito = [];
let categoriaActual = "todos";


// 1. Renderizar productos según la categoría seleccionada
function renderizarProductos(categoria) {
  if (!gridProductos) return;

  const productosFiltrados =
    categoria === "todos"
      ? catalogopeluchoclothes.slice(0, 18)
      : catalogopeluchoclothes.filter((item) => item.categoria === categoria).slice(0, 6);

  if (productosFiltrados.length === 0) {
    gridProductos.innerHTML = `<p class="cart-empty">No hay productos disponibles en esta categoria.</p>`;
    return;
  }

  gridProductos.innerHTML = productosFiltrados
    .map((producto) => {
      // Usa la imagen personalizada de tu carpeta o una por defecto si aún no la asignas
      const rutaImagen = producto.image || "img/Ropa 1.jpg";

      return `
        <article class="product-card">
          <div class="product-card__img-wrap">
            <img
              class="product-card__img"
              src="${rutaImagen}"
              alt="${producto.nombre}"
              loading="lazy"
            />
            <span class="product-card__badge">${producto.etiqueta}</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${producto.nombre}</h3>
            <p class="product-card__desc">${producto.descripcion}</p>
            <div class="product-card__footer">
              <span class="product-card__price">$${producto.precio} MXN</span>
              <button
                class="btn-add-cart"
                type="button"
                onclick="agregarAlCarrito(${producto.id})"
              >
                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// 2. Eventos para los botones de categorías
botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesCategoria.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-selected", "false");
    });


    boton.classList.add("is-active");
    boton.setAttribute("aria-selected", "true");


    categoriaActual = boton.dataset.category;
    renderizarProductos(categoriaActual);
  });
});


// 3. Funciones del carrito de compras
function abrirCarrito() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;
}


function cerrarCarrito() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;
}


function agregarAlCarrito(idProducto) {
  const producto = catalogopeluchoclothes.find((item) => item.id === idProducto);
  if (!producto) return;

  const existente = carrito.find((item) => item.id === idProducto);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      ...producto,
      image: producto.image || "img/Ropa 2.jpg",
      cantidad: 1,
    });
  }

  actualizarCarritoUI();
  abrirCarrito();
}


function cambiarCantidad(idProducto, delta) {
  const item = carrito.find((prod) => prod.id === idProducto);
  if (!item) return;


  item.cantidad += delta;
  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto);
    return;
  }


  actualizarCarritoUI();
}


function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((item) => item.id !== idProducto);
  actualizarCarritoUI();
}


function actualizarCarritoUI() {
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );


  cartCount.textContent = totalUnidades;
  cartTotal.textContent = `$${totalPrecio} MXN`;


  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="cart-empty">Tu carrito está vacío. Agrega productos desde el menú.</p>`;
    return;
  }


  cartItemsContainer.innerHTML = carrito
    .map(
      (item) => `
      <div class="cart-item">
        <img
          class="cart-item__thumb"
          src="${item.image}"
          alt="${item.nombre}"
        />
        <div class="cart-item__info">
          <h4>${item.nombre}</h4>
          <p>$${item.precio} MXN c/u &middot; Subtotal: $${item.precio * item.cantidad} MXN</p>
        </div>
        <div class="cart-item__controls">
          <button
            class="qty-btn"
            type="button"
            aria-label="Disminuir cantidad"
            onclick="cambiarCantidad(${item.id}, -1)"
          >-</button>
          <span>${item.cantidad}</span>
          <button
            class="qty-btn"
            type="button"
            aria-label="Aumentar cantidad"
            onclick="cambiarCantidad(${item.id}, 1)"
          >+</button>
          <button
            class="cart-remove-btn"
            type="button"
            aria-label="Eliminar producto"
            onclick="eliminarDelCarrito(${item.id})"
          >
            <i class="fa-solid fa-trash" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    `
    )
    .join("");
}


// 4. Eventos de apertura, cierre, vaciado y compra
if (cartTrigger) cartTrigger.addEventListener("click", abrirCarrito);
if (cartClose) cartClose.addEventListener("click", cerrarCarrito);
if (cartBackdrop) cartBackdrop.addEventListener("click", cerrarCarrito);


if (cartClear) {
  cartClear.addEventListener("click", () => {
    carrito = [];
    actualizarCarritoUI();
  });
}


if (cartCheckout) {
  cartCheckout.addEventListener("click", () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío. Agrega al menos un producto.");
      return;
    }
    alert(`¡Gracias por tu pedido en Pelucho-Clothes! Total a pagar: ${cartTotal.textContent}`);
    carrito = [];
    actualizarCarritoUI();
    cerrarCarrito();
  });
}


// Inicializar catálogo al cargar la página
renderizarProductos(categoriaActual);