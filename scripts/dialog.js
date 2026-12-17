// Элементы модалки и кнопок
const dialog = document.querySelector(".dialog");
const openDialogButton = document.querySelector(".save__button");
const closeDialogButton = document.querySelector(".dialog__button");

if (dialog && openDialogButton && closeDialogButton) {
  // Открываем модалку по кнопке «Сохранить на память»
  openDialogButton.addEventListener("click", () => {
    dialog.showModal();
  });

  // Закрываем по кнопке «ОК»
  closeDialogButton.addEventListener("click", () => {
    dialog.close();
  });

  // Клик по затемнённому фону вне окна тоже закрывает модалку
  dialog.addEventListener("click", (event) => {
    const rect = dialog.getBoundingClientRect();
    const isInsideDialog =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;

    if (!isInsideDialog) {
      dialog.close();
    }
  });
}
