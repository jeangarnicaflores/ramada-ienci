const currentYear = document.getElementById("currentYear");
const productsGrid = document.getElementById("productsGrid");
const paymentDialog = document.getElementById("paymentDialog");
const paymentProductName = document.getElementById("paymentProductName");
const paymentProductPrice = document.getElementById("paymentProductPrice");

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

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

function addPaymentButton(card) {
  const productContent = card.querySelector(".product-content");

  if (!productContent || productContent.querySelector(".payment-button")) {
    return;
  }

  const paymentButton = document.createElement("button");
  paymentButton.className = "payment-button";
  paymentButton.type = "button";
  paymentButton.textContent = "Ver datos de pago";
  productContent.append(paymentButton);
}

function showPaymentDetails(card) {
  const name = card.querySelector("h4")?.textContent.trim() || "Producto";
  const price = card.querySelector(".price")?.textContent.trim() || "";

  paymentProductName.textContent = name;
  paymentProductPrice.textContent = price;
  paymentDialog.showModal();
}

if (productsGrid && paymentDialog) {
  productsGrid.querySelectorAll(".product-card").forEach(addPaymentButton);

  productsGrid.addEventListener("click", (event) => {
    const paymentButton = event.target.closest(".payment-button");
    const card = paymentButton?.closest(".product-card");

    if (card) {
      showPaymentDetails(card);
    }
  });

  // Cierra la ventana de pago al tocar fuera de ella.
  paymentDialog.addEventListener("click", (event) => {
    if (event.target === paymentDialog) {
      paymentDialog.close();
    }
  });
}
