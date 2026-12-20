const orderButton = document.querySelector(".order-button");
const backdrop = document.querySelector(".backdrop");
const modal = document.querySelector(".modal");
const closeButton = document.querySelector(".modal-close");
const pageSections = document.querySelectorAll(
  "body > header, body > main, body > footer",
);

function setModalOpen(isOpen) {
  if (!isOpen) {
    pageSections.forEach((section) => (section.inert = false));
    orderButton.focus();
  }

  backdrop.classList.toggle("is-open", isOpen);
  backdrop.inert = !isOpen;
  orderButton.setAttribute("aria-expanded", String(isOpen));
  document.body.style.overflow = isOpen ? "hidden" : "";

  if (isOpen) {
    pageSections.forEach((section) => (section.inert = true));
    closeButton.focus();
  }
}

orderButton.addEventListener("click", () => setModalOpen(true));
closeButton.addEventListener("click", () => setModalOpen(false));

backdrop.addEventListener("click", (event) => {
  if (event.target === backdrop) setModalOpen(false);
});

modal.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setModalOpen(false);
    return;
  }

  if (event.key !== "Tab") return;

  const controls = modal.querySelectorAll("button, input, textarea, a[href]");
  const first = controls[0];
  const last = controls[controls.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

document.querySelectorAll(".contact-form, .subscribe-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.nextElementSibling.textContent = "Demo form. No data was sent.";
  });
});
