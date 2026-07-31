// ==========================================
// CAFETERÍA AROMA CAFÉ
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  console.log("☕ Bienvenido a Cafetería Aroma Café");

  // Promociones del día
  const promociones = [
    "☕ Lunes: Espresso con 20% de descuento.",
    "🥐 Martes: Cappuccino + Croissant por ₡3.500.",
    "🍰 Miércoles: Café + Cheesecake por ₡4.500.",
    "🥤 Jueves: Frappé al 15% de descuento.",
    "🍩 Viernes: Dona gratis con cualquier Latte.",
    "👨‍👩‍👧‍👦 Sábado: Combo Familiar con descuento.",
    "🎉 Domingo: 2x1 en bebidas calientes.",
  ];

  // Mostrar promoción automáticamente al abrir la página
  const hoy = new Date().getDay();

  const indice = hoy === 0 ? 6 : hoy - 1;

  alert(
    "☕ Cafetería Aroma Café\n\n" +
      "Promoción del día:\n" +
      promociones[indice],
  );

  // Botón de promoción (si lo deseas conservar)
  const promoBtn = document.getElementById("promoBtn");

  if (promoBtn) {
    promoBtn.addEventListener("click", () => {
      alert("☕ Promoción del día:\n\n" + promociones[indice]);
    });
  }

  // Formulario
  const formulario = document.querySelector("form");

  if (formulario) {
    formulario.addEventListener("submit", function (e) {
      e.preventDefault();

      alert("✅ Gracias por contactarnos. Te responderemos muy pronto.");

      this.reset();
    });
  }
});
