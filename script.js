const contenerdor = document.querySelectorAll(".btnlike");

contenerdor.forEach((contenerdor) => {
  let contador = 0;
  const boton = contenerdor.querySelector(".btn_likes");
  const texto = contenerdor.querySelector(".likes");

  boton.addEventListener("click", () => {
    contador++;
    texto.textContent = contador + " like(s)";
  });
});
