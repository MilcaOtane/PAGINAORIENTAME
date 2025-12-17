document.addEventListener("DOMContentLoaded", () => {
  const chatbotBubble = document.querySelector(".chatbot-bubble");

  if (!chatbotBubble) return;

  chatbotBubble.addEventListener("click", function (event) {
    event.preventDefault();

    const continuar = confirm(
      "Vas a salir de esta página para ir al chatbot ORI. ¿Deseas continuar?"
    );

    if (continuar) {
      window.location.href = this.href;
    }
  });
});
