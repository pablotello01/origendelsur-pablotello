const products = [
  {
    id: "1",
    name: "Mate Imperial de Calabaza",
    category: "mate",
    price: 8500,
    description:
      "Mate tradicional de calabaza curada, con virola de alpaca y base de madera. Ideal para disfrutar del mate más auténtico.",
    images: ["../multimedia/fabricacion2.jpeg"],
    featured: true,
  },
  {
    id: "2",
    name: "Mate de Algarrobo Premium",
    category: "mate",
    price: 12000,
    description:
      "Mate tallado a mano en madera de algarrobo argentino. Diseño único y elegante con acabado natural.",
    images: ["../multimedia/fotoproducto2.jpeg"],
    featured: true,
  },
  {
    id: "3",
    name: "Bombilla de Alpaca Clásica",
    category: "bombilla",
    price: 3500,
    description:
      "Bombilla tradicional de alpaca con filtro desmontable. Diseño clásico y duradero.",
    images: ["../multimedia/fotoproducto1.jpeg"],
    featured: true,
  },
  {
    id: "4",
    name: "Yerba Mate Orgánica 1kg",
    category: "yerba",
    price: 4200,
    description:
      "Yerba mate orgánica con palo, cultivada de forma sustentable. Sabor suave y equilibrado.",
    images: ["../multimedia/yerba1.jpeg"],
    featured: true,
  },
  {
    id: "5",
    name: "Mate Camionero de Cuero",
    category: "mate",
    price: 9500,
    description:
      "Mate forrado en cuero vacuno con detalles artesanales. Perfecto para llevar a todos lados.",
    images: ["../multimedia/mateproducto.jpeg"],
  },
  {
    id: "6",
    name: "Bombilla Pico de Loro",
    category: "bombilla",
    price: 4500,
    description:
      "Bombilla de acero inoxidable con diseño pico de loro. Filtro especial anti-obstrucción.",
    images: ["../multimedia/bombilla.jpeg"],
  },
  {
    id: "7",
    name: "Yerba Mate Serrana 500g",
    category: "yerba",
    price: 2800,
    description:
      "Yerba mate de las sierras argentinas, estacionada naturalmente. Sabor intenso y aromático.",
    images: ["../multimedia/yerba2.jpeg"],
  },
  {
    id: "8",
    name: "Mate de Cerámica Esmaltada",
    category: "mate",
    price: 7500,
    description:
      "Mate de cerámica con esmalte artesanal. Diseño moderno que mantiene la temperatura ideal.",
    images: ["../multimedia/mateceramica.jpeg"],
  },
];

function loadProductData(product) {
  // Títulos y texto
  document.getElementById("pdp-title").textContent = product.name;
  document.getElementById("pdp-description").textContent = product.description;
  document.getElementById("pdp-price").textContent =
    "$" + product.price.toLocaleString("es-AR");
  document.getElementById("pdp-category").textContent = product.category;

  // Imágenes
  const images = product.images;

  // Imagen principal
  const mainImg = document.getElementById("pdp-main-image");
  mainImg.src = images[0];

  // Thumbnails
  const thumbs = document.getElementById("pdp-thumbs");
  thumbs.innerHTML = "";

  if (images.length > 1) {
    images.forEach((img) => {
      const thumb = document.createElement("img");
      thumb.src = img;
      thumb.className = "img-thumbnail rounded me-2";
      thumb.style.width = "80px";
      thumb.style.cursor = "pointer";

      thumb.onclick = () => {
        mainImg.src = img;
      };

      thumbs.appendChild(thumb);
    });
  }
}

// --- CARGA SEGÚN QUERY string ?id= --- //

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");

  const product = products.find((p) => p.id === productId);

  if (product) {
    loadProductData(product);
  } else {
    console.warn("Producto no encontrado. Mostrando el primero.");
    loadProductData(products[0]);
  }
});
