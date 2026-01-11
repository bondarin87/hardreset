document.addEventListener("DOMContentLoaded", () => {

  let tipoSeleccionado = null;

  const precios = {
    pared: 45,
    piso: 35,
    demo: 120,
    hueco: 60
  };

  const botones = document.querySelectorAll(".opciones button");
  const cantidad = document.getElementById("cantidad");
  const precio = document.getElementById("precio");
  const estado = document.getElementById("estado-calculo");
  const desmonte = document.getElementById("desmonte");
  const whatsapp = document.getElementById("btn-whatsapp");
  const sonido = document.getElementById("metalSound");

  botones.forEach(btn => {
    btn.addEventListener("click", () => {
      botones.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      tipoSeleccionado = btn.dataset.tipo;
      calcular();
    });
  });

  cantidad.addEventListener("input", calcular);
  desmonte.addEventListener("change", calcular);

  function calcular() {
    if (!tipoSeleccionado || !cantidad.value) {
      estado.textContent = "—";
      precio.textContent = "—";
      return;
    }

    let total = precios[tipoSeleccionado] * Number(cantidad.value);
    if (desmonte.checked) total += 200;

    estado.textContent = "Precio estimado";
    precio.textContent = `S/ ${total}`;

    sonido.currentTime = 0;
    sonido.play().catch(()=>{});

    whatsapp.href = `https://wa.me/51XXXXXXXXX?text=Precio%20referencial:%20S/${total}`;
  }

});