const dialog = document.querySelector(".dialog");
const openDialogButton = document.querySelector(".save__button");
const closeDialogButton = document.querySelector(".dialog__button");

if (dialog && openDialogButton && closeDialogButton) {
  openDialogButton.addEventListener("click", () => {
    dialog.showModal();
  });

  closeDialogButton.addEventListener("click", () => {
    dialog.close();
  });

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
