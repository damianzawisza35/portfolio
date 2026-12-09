const dialog = document.querySelector(".photo-dialog");
const largeImage = dialog.querySelector("img");
const caption = dialog.querySelector("p");

document.querySelectorAll(".photo-button").forEach((button) => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    largeImage.src = image.src;
    largeImage.alt = image.alt;
    caption.textContent = image.alt;
    dialog.showModal();
  });
});

dialog.querySelector(".close-photo").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
