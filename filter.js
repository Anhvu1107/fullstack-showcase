const projects = [...document.querySelectorAll("article")];
const buttons = [...document.querySelectorAll("nav button")];
buttons.forEach((button, i) =>
  button.addEventListener("click", () => {
    buttons.forEach((item) =>
      item.setAttribute("aria-pressed", String(item === button)),
    );
    projects.forEach(
      (item) =>
        (item.hidden = !!i && item.dataset.group !== button.textContent),
    );
    document.querySelector("output").textContent =
      projects.filter((item) => !item.hidden).length + " projects";
  }),
);
