const currentYear = document.getElementById("currentYear");
const productsGrid = document.getElementById("productsGrid");
const addProductButton = document.getElementById("addProductButton");
const productTemplate = document.getElementById("productTemplate");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

function observeRevealElements(scope = document) {
  scope.querySelectorAll(".reveal").forEach((element) => {
    if (!element.classList.contains("is-visible")) {
      revealObserver.observe(element);
    }
  });
}

function removeProductCard(card) {
  card.classList.add("removing");

  window.setTimeout(() => {
    card.remove();
  }, 260);
}

function createProductCardFromTemplate() {
  // Esta es la plantilla que se clona al presionar "Agregar producto".
  // Cambia aquí el contenido por defecto si quieres otro nombre, imagen o precio inicial.
  const fragment = productTemplate.content.cloneNode(true);
  const card = fragment.querySelector(".product-card");

  // Si luego quieres otra imagen inicial, reemplaza esta ruta por una dentro de /assets/images/
  // Ejemplo: assets/images/nuevo-producto.jpg
  const image = card.querySelector("img");
  image.src = "assets/images/placeholder-producto.svg";
  image.alt = "Nuevo producto";

  card.querySelector("h3").textContent = "Nuevo producto";
  card.querySelector("p").textContent =
    "Descripción breve para el nuevo producto agregado dinámicamente.";
  card.querySelector(".price").textContent = "$0";

  return card;
}

if (productsGrid) {
  productsGrid.addEventListener("click", (event) => {
    const removeButton = event.target.closest(".remove-product");

    if (removeButton) {
      const card = removeButton.closest(".product-card");
      if (card) {
        removeProductCard(card);
      }
      return;
    }

    const addButton = event.target.closest("#addProductButton");
    if (addButton) {
      const newCard = createProductCardFromTemplate();
      addProductButton.insertAdjacentElement("beforebegin", newCard);
      observeRevealElements(newCard);
      requestAnimationFrame(() => {
        newCard.classList.add("is-visible");
      });
    }
  });
}

observeRevealElements();
