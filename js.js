// Lista de perfumes
const productos = [
    {
        nombre: "Victoria's Secret Lavender & Vanilla",
        descripcion: "Una fragancia aromática que te sumerge en una experiencia sensorial única. Lanzada en 2020, su deliciosa mezcla de granada y loto transforma tu rutina diaria en un momento de pura indulgencia.",
        precio: 355.00,
        imagen: "perfume1.jpeg"
    },
    {
        nombre: "Bruma Perfumada Victoria's Secret",
        descripcion: "Esta fragancia es fresca, delicada y ligera, ideal para esos días calurosos de verano.",
        precio: 398.00,
        imagen: "perfume2.jpeg"
    },
    {
        nombre: "Victoria's Secret Dream Angel Fine Fragrance Mist",
        descripcion: "Aroma dulce y seductor con notas de almendra y cacao. Perfecto para la noche.",
        precio: 912.00,
        imagen: "perfume3.jpeg"
    },
    {
        nombre: "Victoria's Secret Pink Warm and Cozy Body Mist",
        descripcion: "Perfume fresco con notas de granada, flor de loto y ámbar. Femenino y sofisticado.",
        precio: 819.00,
        imagen: "perfume4.jpeg"
    }
];

// Función para crear una tarjeta de producto
function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';
    
    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;

    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;

    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;

    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;

    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';

    // Agregar elementos a la tarjeta
    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);

    return card;
}

// Función para renderizar el catálogo
function renderizarCatalogo() {
    const catalogo = document.getElementById('catalogo');
    productos.forEach(producto => {
        const tarjeta = crearTarjetaProducto(producto);
        catalogo.appendChild(tarjeta);
    });
}

// Cargar el catálogo al abrir la página
window.onload = renderizarCatalogo; // ✅ corregido
